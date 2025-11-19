import express from 'express';
const router = express.Router();
import {
  submitFeedback,      // <-- CHANGE THIS: Import submitFeedback
  getPreviousFeedback,
  getPendingFeedback
} from '../controllers/feedbackController.js';
import { protect } from '../middleware/authMiddleware.js';

// Protected student routes for feedback
router.post('/', protect, submitFeedback); // <-- CHANGE THIS: Use submitFeedback
router.get('/previous', protect, getPreviousFeedback);
router.get('/pending', protect, getPendingFeedback);
export default router;