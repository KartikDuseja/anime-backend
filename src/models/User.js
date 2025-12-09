const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    // This is where we track their shows!
    animeList: [
        {
            animeId: { type: String, required: true }, // From Jikan API
            title: String,
            image: String,
            status: { 
                type: String, 
                enum: ['watching', 'completed', 'plan_to_watch', 'dropped'],
                default: 'plan_to_watch'
            },
            score: { type: Number, default: 0 },
            episodesWatched: { type: Number, default: 0 }
        }
    ]
}, {
    timestamps: true // Automatically adds 'createdAt' and 'updatedAt'
});

module.exports = mongoose.model('User', userSchema);