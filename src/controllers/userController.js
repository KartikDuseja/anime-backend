const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const asyncHandler = require('express-async-handler'); // <--- Import this
const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// @desc    Register a new user
// @route   POST /api/auth/signup
const registerUser = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        res.status(400);
        throw new Error('Please fill in all fields'); // <--- much cleaner!
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
        username,
        email,
        password: hashedPassword,
    });

    if (user) {
        res.status(201).json({
            _id: user.id,
            username: user.username,
            email: user.email,
            token: generateToken(user._id),
        });
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }
});

// @desc    Authenticate a user & get token
// @route   POST /api/auth/login
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
        res.json({
            _id: user.id,
            username: user.username,
            email: user.email,
            token: generateToken(user._id),
        });
    } else {
        res.status(401);
        throw new Error('Invalid email or password');
    }
});

// @desc    Add or Update anime in user's list
// @route   POST /api/auth/animelist
const addAnimeToUserList = asyncHandler(async (req, res) => {
    const { animeId, title, image, status, score, episodesWatched } = req.body;
    const user = req.user; 

    // Find if anime exists in list
    const animeIndex = user.animeList.findIndex(item => item.animeId === animeId);

    if (animeIndex > -1) {
        user.animeList[animeIndex] = { animeId, title, image, status, score, episodesWatched };
    } else {
        user.animeList.push({ animeId, title, image, status, score, episodesWatched });
    }

    await user.save();
    res.status(200).json(user.animeList);
});
// @desc    Get user data
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
    // req.user is already set by our authMiddleware
    res.status(200).json(req.user);
});

// @desc    Remove anime from user's list
// @route   DELETE /api/auth/animelist/:animeId
const deleteAnimeFromList = asyncHandler(async (req, res) => {
    const user = req.user; // Got from middleware
    const { animeId } = req.params; // Got from URL

    // Filter out the anime with the matching ID
    const initialLength = user.animeList.length;
    user.animeList = user.animeList.filter(item => item.animeId !== animeId);

    if (user.animeList.length === initialLength) {
        res.status(404);
        throw new Error('Anime not found in your list');
    }

    await user.save();
    res.status(200).json(user.animeList);
});

// EXPORT
module.exports = { registerUser, loginUser, addAnimeToUserList, getMe, deleteAnimeFromList };