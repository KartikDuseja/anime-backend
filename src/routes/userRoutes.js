const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { registerUser, loginUser, addAnimeToUserList, getMe, deleteAnimeFromList } = require('../controllers/userController');

router.post('/signup', registerUser);
router.post('/login', loginUser); 
router.get('/me', protect, getMe); 


// Protect this route! Only logged in users can hit it.
router.post('/animelist', protect, addAnimeToUserList);
// DELETE request needs an ID in the URL
router.delete('/animelist/:animeId', protect, deleteAnimeFromList);

module.exports = router;