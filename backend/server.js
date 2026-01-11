const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const Submission = require('./models/Submission');
const { auth, checkRole } = require('./middleware/auth');
const authRoutes = require('./routes/auth');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.error('MongoDB connection error:', err));

// Routes

// POST /api/submissions - Save a new writing submission (Student only)
app.post('/api/submissions', auth, checkRole('student'), async (req, res) => {
    try {
        const {
            content,
            wordCount,
            startTime,
            endTime,
            keystrokeData,
            pasteEvents,
            typingSpeedWPM
        } = req.body;

        const newSubmission = new Submission({
            studentId: req.user.name,
            content,
            wordCount,
            startTime,
            endTime,
            keystrokeData,
            pasteEvents,
            typingSpeedWPM
        });

        const savedSubmission = await newSubmission.save();
        res.status(201).json(savedSubmission);
    } catch (error) {
        console.error('Error saving submission:', error);
        res.status(500).json({ error: 'Failed to save submission' });
    }
});

// GET /api/submissions - Get all submissions (Teacher only)
app.get('/api/submissions', auth, checkRole('teacher'), async (req, res) => {
    try {
        const submissions = await Submission.find().sort({ createdAt: -1 });
        res.json(submissions);
    } catch (error) {
        console.error('Error fetching submissions:', error);
        res.status(500).json({ error: 'Failed to fetch submissions' });
    }
});

// GET /api/submissions/:id - Get a specific submission (Teacher only)
app.get('/api/submissions/:id', auth, checkRole('teacher'), async (req, res) => {
    try {
        const submission = await Submission.findById(req.params.id);
        if (!submission) return res.status(404).json({ error: 'Submission not found' });
        res.json(submission);
    } catch (error) {
        console.error('Error fetching submission:', error);
        res.status(500).json({ error: 'Failed to fetch submission' });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
