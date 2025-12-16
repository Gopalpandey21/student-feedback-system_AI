import asyncHandler from 'express-async-handler';
import generateToken from '../utils/generateToken.js';
import Admin from '../models/adminModel.js';
import Student from '../models/studentModel.js';
import Faculty from '../models/facultyModel.js';
import Course from '../models/courseModel.js';
import Feedback from '../models/feedbackModel.js';
import mongoose from 'mongoose';
import Question from '../models/questionModel.js';
// @desc    Register a new admin (TEMPORARY)
// @route   POST /api/admin/register
// @access  Public
const registerAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  try {
    const adminExists = await Admin.findOne({ email });
    if (adminExists) {
      return res.status(400).json({ message: 'Admin already exists' });
    }

    const admin = await Admin.create({
      email,
      password,
    });

    if (admin) {
      res.status(201).json({
        _id: admin._id,
        email: admin.email,
        message: 'Admin created successfully. You can now delete this route.',
      });
    } else {
      res.status(400).json({ message: 'Invalid admin data' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @desc    Auth admin & get token
// @route   POST /api/admin/login
// @access  Public
const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email });

  if (admin && (await admin.matchPassword(password))) {
    // --- FIX: Use 'jwtAdmin' cookie name ---
    generateToken(res, admin._id, 'admin', 'jwtAdmin'); 

    res.json({
      _id: admin._id,
      email: admin.email,
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
});

// @desc    Logout admin / clear cookie
// @route   POST /api/admin/logout
// @access  Public
const logoutAdmin = asyncHandler(async (req, res) => {
  // --- FIX: Clear 'jwtAdmin' cookie ---
  res.cookie('jwtAdmin', '', {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({ message: 'Admin logged out successfully' });
});

// @desc    Add a new faculty member
// @route   POST /api/admin/faculty
// @access  Private (Admin)
const addFaculty = asyncHandler(async (req, res) => {
  const { facultyId, name, email, department, imageUrl } = req.body;

  const facultyExists = await Faculty.findOne({ email });
  if (facultyExists) {
    res.status(400);
    throw new Error('Faculty with this email already exists');
  }
  const idExists = await Faculty.findOne({ facultyId });
  if (idExists) {
    res.status(400);
    throw new Error('Faculty with this ID already exists');
  }

  const faculty = await Faculty.create({
    facultyId,
    name,
    email,
    department,
    imageUrl: imageUrl || `https://ui-avatars.com/api/?name=${name}&background=random`,
  });

  res.status(201).json(faculty);
});

// @desc    Add a new course
// @route   POST /api/admin/course
// @access  Private (Admin)
const addCourse = asyncHandler(async (req, res) => {
  const { courseCode, title, semester, facultyId } = req.body;

  const courseExists = await Course.findOne({ courseCode });
  if (courseExists) {
    res.status(400);
    throw new Error('Course with this code already exists');
  }

  const faculty = await Faculty.findOne({ facultyId });
  if (!faculty) {
    res.status(404);
    throw new Error('Faculty not found with provided ID');
  }

  const course = await Course.create({
    courseCode,
    title,
    semester: Number(semester),
    faculty: faculty._id,
  });

  faculty.coursesTaught.push(course._id);
  await faculty.save();

  res.status(201).json(course);
});

// @desc    Enroll a student in a course
// @route   POST /api/admin/enroll
// @access  Private (Admin)
const enrollStudent = asyncHandler(async (req, res) => {
  const { studentId, courseId } = req.body; 

  const student = await Student.findById(studentId);
  const course = await Course.findById(courseId);

  if (!student || !course) {
    res.status(404);
    throw new Error('Student or Course not found');
  }

  if (!student.enrolledCourses.includes(courseId)) {
    student.enrolledCourses.push(courseId);
    await student.save();
  }

  if (!course.studentsEnrolled.includes(studentId)) {
    course.studentsEnrolled.push(studentId);
    await course.save();
  }

  res.status(200).json({ message: 'Student enrolled successfully' });
});

// @desc    Get all feedback (optionally filtered by faculty)
// @route   GET /api/admin/feedback
// @access  Private (Admin)
const getAllFeedback = asyncHandler(async (req, res) => {
  const { facultyId } = req.query;

  let filter = {};
  if (facultyId) {
    filter.faculty = facultyId;
  }

  const feedback = await Feedback.find(filter)
    .populate('student', 'name studentId')
    .populate('faculty', 'name')
    .populate('course', 'title')
    .sort({ createdAt: -1 });

  res.status(200).json(feedback);
});

// @desc    Get admin stats
// @route   GET /api/admin/stats
// @access  Private (Admin)
const getAdminStats = asyncHandler(async (req, res) => {
  const totalStudents = await Student.countDocuments();
  const totalFaculty = await Faculty.countDocuments();
  const totalCourses = await Course.countDocuments();
  const totalFeedback = await Feedback.countDocuments();

  const topFaculty = await Faculty.find({})
    .sort({ averageRating: -1 })
    .limit(3);

  res.status(200).json({
    totalStudents,
    totalFaculty,
    totalCourses,
    totalFeedback,
    topFaculty,
    message: 'Admin stats dashboard data',
  });
});

// @desc    Get all students (filtered by attendance)
// @route   GET /api/admin/students
// @access  Private (Admin)
const getFilteredStudents = asyncHandler(async (req, res) => {
  const attendanceThreshold = req.query.attendance ? Number(req.query.attendance) : 0;

  const students = await Student.find({ attendance: { $gte: attendanceThreshold } }).select('-password');
  res.status(200).json(students);
});

// @desc    Get all faculty (filtered by semester or courseCode)
// @route   GET /api/admin/faculty
// @access  Private (Admin)
const getFilteredFaculty = asyncHandler(async (req, res) => {
  const { courseCode, semester } = req.query;

  try {
    let filter = {};

    if (semester) {
      const coursesInSemester = await Course.find({ semester: Number(semester) });
      const facultyIds = coursesInSemester.map(course => course.faculty);
      filter = { _id: { $in: facultyIds } };
    } 
    else if (courseCode) {
      const course = await Course.findOne({ courseCode: courseCode });
      if (!course) {
        return res.status(404).json({ message: 'Course not found' });
      }
      filter = { _id: course.faculty };
    }

    const faculty = await Faculty.find(filter).populate('coursesTaught');
    res.status(200).json(faculty);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// new 

const uploadQuestionsJson = asyncHandler(async (req, res) => {
  // 1. Check if file exists from Multer middleware
  if (!req.file) {
    res.status(400);
    throw new Error('No file uploaded');
  }

  try {
    // 2. Convert buffer to string and parse JSON
    const jsonString = req.file.buffer.toString('utf8');
    let questionsData = JSON.parse(jsonString);

    // 3. Basic Validation (Ensure it's an array)
    if (!Array.isArray(questionsData)) {
         res.status(400);
         throw new Error('Invalid JSON format. Must be an array of question objects.');
    }

    // 4. Strategy: Replace existing questions with new ones.
    // First, delete all existing questions.
    await Question.deleteMany({});

    // Second, insert the new questions
    await Question.insertMany(questionsData);

    res.status(200).json({ message: `Successfully imported ${questionsData.length} questions.` });

  } catch (error) {
    // Handle JSON parse errors or validation errors
    console.error("JSON Upload Error:", error);
    res.status(400);
    throw new Error(error.message || 'Failed to process JSON file');
  }
});
export {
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
  uploadQuestionsJson
};