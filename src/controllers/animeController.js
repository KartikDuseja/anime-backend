const axios = require('axios');

const searchAnime = async (req, res) => {
    const query = req.query.q; // Get the search term from URL query

    if (!query) {
        return res.status(400).json({ message: "Please provide a search query" });
    }

    try {
        // Fetch data from Jikan API
        const response = await axios.get(`https://api.jikan.moe/v4/anime?q=${query}&limit=10`);
        
        // Return the data to our client
        res.json(response.data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching data from Jikan API" });
    }
};

module.exports = { searchAnime };