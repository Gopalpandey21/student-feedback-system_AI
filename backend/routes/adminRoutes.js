import express from 'express';
import multer from 'multer'; // Import Multer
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
  uploadQuestionsJson,
} from '../controllers/adminController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

// --- FIX: CONFIGURE MULTER HERE ---
const storage = multer.memoryStorage(); // Store file in memory to parse immediately
const upload = multer({ storage: storage });
// ----------------------------------

// Public routes
router.post('/register', registerAdmin);
router.post('/login', loginAdmin);
router.post('/logout', logoutAdmin);

// Protected Admin Routes
router.post('/faculty', protectAdmin, addFaculty);
router.post('/course', protectAdmin, addCourse);
router.post('/enroll', protectAdmin, enrollStudent);
router.get('/stats', protectAdmin, getAdminStats);
router.get('/students', protectAdmin, getFilteredStudents);
router.get('/faculty', protectAdmin, getFilteredFaculty);
router.get('/feedback', protectAdmin, getAllFeedback);

// Now 'upload' is defined and this will work
router.post('/questions/upload', protectAdmin, upload.single('questionFile'), uploadQuestionsJson);

export default router;