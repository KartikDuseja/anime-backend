const Review = require('../models/Review');

const reviewController = {
  // POST /api/reviews - Add a review
  addReview: async (req, res) => {
    try {
      const { animeId, animeTitle, content, rating } = req.body;
      const userId = req.user.userId || req.user.id || req.user._id;
      const username = req.user.username || "Anonymous"; // Fallback if username isn't in token

      if (!userId) {
          return res.status(401).json({ message: "User ID missing from token" });
      }
      // Check for duplicates (though the model index also catches this)
      const existing = await Review.findOne({ userId, animeId });
      if (existing) {
        return res.status(400).json({ message: "You already reviewed this anime" });
      }

      const newReview = new Review({
        userId,
        username,
        animeId,
        animeTitle,
        content,
      });

      await newReview.save();
      res.status(201).json(newReview);
    } catch (error) {
      if (error.code === 11000) {
        return res.status(400).json({ message: "You already reviewed this anime" });
      }
      res.status(500).json({ message: "Error adding review", error: error.message });
    }
  },

  // GET /api/reviews/:animeId - Get all reviews for a specific anime
  getReviewsByAnime: async (req, res) => {
    try {
      const { animeId } = req.params;
      const reviews = await Review.find({ animeId }).sort({ createdAt: -1 });
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ message: "Error fetching reviews", error: error.message });
    }
  },

  // DELETE /api/reviews/:id - Delete your own review
  deleteReview: async (req, res) => {
    try {
      const review = await Review.findById(req.params.id);
      
      if (!review) return res.status(404).json({ message: "Review not found" });

      // Security check: strictly match IDs
      if (review.userId.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to delete this review" });
      }

      await Review.findByIdAndDelete(req.params.id);
      res.json({ message: "Review deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Error deleting review", error: error.message });
    }
  }
};

module.exports = reviewController;