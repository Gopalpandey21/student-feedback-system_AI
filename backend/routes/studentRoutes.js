import express from 'express';
const router = express.Router();
import {
  registerUser,   // <-- Import registerUser
  authUser,       // <-- Import authUser (your login function)
  logoutStudent
} from '../controllers/studentAuthController.js';
import { protect } from '../middleware/authMiddleware.js';

// Public routes
router.post('/register', registerUser); // Use registerUser
router.post('/login', authUser);       // Use authUser for login
router.post('/logout', logoutStudent);

// Example of a protected student route
router.get('/profile', protect, (req, res) => res.send('Student Profile - Protected'));

export default router;