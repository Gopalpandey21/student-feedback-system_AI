import asyncHandler from 'express-async-handler';
import generateToken from '../utils/generateToken.js';
import Student from '../models/studentModel.js';

// @desc    Auth student & get token
// @route   POST /api/students/login
// @access  Public
const authUser = asyncHandler(async (req, res) => {
  const { studentId, password } = req.body;

  const student = await Student.findOne({ studentId });

  if (student && (await student.matchPassword(password))) {
    // --- Change cookie name to 'jwtStudent' ---
    generateToken(res, student._id, 'student', 'jwtStudent'); 

    res.json({
      _id: student._id,
      name: student.name,
      studentId: student.studentId,
      email: student.email,
      semester: student.semester,
    });
  } else {
    res.status(401);
    throw new Error('Invalid student ID or password');
  }
});

// @desc    Register a new student
// @route   POST /api/students/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, studentId, email, password, semester } = req.body;

  const studentExists = await Student.findOne({ studentId });
  if (studentExists) {
    res.status(400);
    throw new Error('Student already exists');
  }

  const student = await Student.create({
    name,
    studentId,
    email,
    password,
    semester: Number(semester),
  });

  if (student) {
    // --- Change cookie name to 'jwtStudent' here too ---
    generateToken(res, student._id, 'student', 'jwtStudent'); 
    res.status(201).json({
      _id: student._id,
      name: student.name,
      studentId: student.studentId,
      email: student.email,
      semester: student.semester,
    });
  } else {
    res.status(400);
    throw new Error('Invalid student data');
  }
});

// @desc    Logout student / clear cookie
// @route   POST /api/students/logout
// @access  Public
const logoutStudent = asyncHandler(async (req, res) => {
  // --- Clear the 'jwtStudent' cookie ---
  res.cookie('jwtStudent', '', {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({ message: 'Student logged out successfully' });
});

export {
  authUser, // <-- This is your login function
  registerUser, // <-- This is your register function
  logoutStudent,
};