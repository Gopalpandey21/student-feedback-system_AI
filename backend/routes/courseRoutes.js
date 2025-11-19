import express from 'express';
const router = express.Router();
import {
  getCourses,
  getCoursesByFaculty,
} from '../controllers/courseController.js';

router.route('/').get(getCourses);
router.route('/by-faculty/:facultyId').get(getCoursesByFaculty);

export default router;