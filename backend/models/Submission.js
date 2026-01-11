const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
    studentId: {
        type: String, // Can be a name or ID
        default: 'Anonymous',
    },
    content: {
        type: String,
        required: true,
    },
    wordCount: {
        type: Number,
        default: 0,
    },
    startTime: {
        type: Date,
        required: true,
    },
    endTime: {
        type: Date,
        required: true,
    },
    keystrokeData: {
        type: Array, // Stores raw timestamps or stats
        default: [],
    },
    pasteEvents: [
        {
            timestamp: Date,
            pastedText: String,
            length: Number,
        },
    ],
    typingSpeedWPM: {
        type: Number,
        default: 0,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Submission', submissionSchema);
