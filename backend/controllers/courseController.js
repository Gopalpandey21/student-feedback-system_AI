import asyncHandler from 'express-async-handler';
import Course from '../models/courseModel.js';
import Faculty from '../models/facultyModel.js';

// @desc    Fetch all courses
// @route   GET /api/courses
// @access  Public
const getCourses = asyncHandler(async (req, res) => {
  const courses = await Course.find({}).populate('faculty', 'name');
  res.json(courses);
});

// @desc    Fetch courses taught by a specific faculty
// @route   GET /api/courses/by-faculty/:facultyId
// @access  Public
const getCoursesByFaculty = asyncHandler(async (req, res) => {
  // :facultyId is the MongoDB _id
  const courses = await Course.find({ faculty: req.params.facultyId });
  res.json(courses);
});

export { getCourses, getCoursesByFaculty };