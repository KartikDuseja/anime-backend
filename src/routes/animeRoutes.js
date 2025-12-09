const express = require('express');
const router = express.Router();
const { searchAnime } = require('../controllers/animeController');

// GET /api/anime/search?q=naruto
router.get('/search', searchAnime);

module.exports = router;