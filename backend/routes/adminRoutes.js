import express from 'express';
const router = express.Router();
import {
  registerAdmin,
  loginAdmin,
  logoutAdmin,
  getAdminStats,
  getFilteredStudents,
  getFilteredFaculty,
  getAllFeedback,
  addFaculty,
  addCourse,
  enrollStudent,
} from '../controllers/adminController.js';
import { protectAdmin } from '../middleware/authMiddleware.js'; // <--- IMPORT protectAdmin

// Public routes
router.post('/register', registerAdmin);
router.post('/login', loginAdmin);
router.post('/logout', logoutAdmin);

// Protected Admin Routes
// Use 'protectAdmin' for all these routes
router.post('/faculty', protectAdmin, addFaculty);
router.post('/course', protectAdmin, addCourse);
router.post('/enroll', protectAdmin, enrollStudent);
router.get('/stats', protectAdmin, getAdminStats);
router.get('/students', protectAdmin, getFilteredStudents);
router.get('/faculty', protectAdmin, getFilteredFaculty);
router.get('/feedback', protectAdmin, getAllFeedback);

export default router;