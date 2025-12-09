const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  username: { 
    type: String, 
    required: true 
  },
  animeId: { 
    type: String, 
    required: true 
  },
  animeTitle: { 
    type: String, 
    required: true 
  },
  content: { 
    type: String, 
    required: true,
    trim: true,
    maxLength: 500 // Good practice to limit length
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Compound index: ensures a user can only review a specific anime once
reviewSchema.index({ userId: 1, animeId: 1 }, { unique: true });

module.exports = mongoose.model('Review', reviewSchema);