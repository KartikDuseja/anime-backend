require('dotenv').config();
const express = require('express');
const cors = require('cors');
const animeRoutes = require('./routes/animeRoutes');
const userRoutes = require('./routes/userRoutes');
const reviewRoutes = require('./routes/reviewRoutes');

const { errorHandler } = require('./middleware/errorMiddleware');
const connectDB = require('./config/db'); // Import the connection logic
const app = express();
const PORT = process.env.PORT || 5000;

connectDB();
// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/anime', animeRoutes);
app.use('/api/auth', userRoutes);
app.use('/api/reviews', reviewRoutes);

app.get('/', (req, res) => {
    res.send('Anime Backend is running!');
});
app.use(errorHandler);
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});