import express from 'express';
import asyncHandler from 'express-async-handler';
import Question from '../models/questionModel.js';
import { protect } from '../middleware/authMiddleware.js'; // Assuming students need to be logged in

const router = express.Router();

// @desc    Get all active feedback questions
// @route   GET /api/questions
// @access  Private (Student)
router.get('/', protect, asyncHandler(async (req, res) => {
    // Fetch questions and sort by defined order
    const questions = await Question.find({}).sort({ order: 1 });
    res.json(questions);
}));

export default router;