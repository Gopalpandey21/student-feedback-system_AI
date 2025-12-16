import asyncHandler from 'express-async-handler';
import Feedback from '../models/feedbackModel.js';
import Faculty from '../models/facultyModel.js';
import Course from '../models/courseModel.js';
import Student from '../models/studentModel.js'; // <-- 1. IMPORTED STUDENT MODEL
import course from '../models/courseModel.js'; // <-- 1. IMPORTED STUDENT MODEL





// @desc    Submit new feedback
// @route   POST /api/feedback
// @access  Private (Student)
const submitFeedback = asyncHandler(async (req, res) => {
  // facultyId and courseId are MongoDB _id strings
  const { facultyId, courseId, ratings, comments } = req.body; 

  if (!req.student) {
    res.status(401);
    throw new Error('Not authorized, student not found');
  }

  // --- 2. FIXED THIS SECTION ---
  // Find faculty and course by their main MongoDB _id
  const faculty = await Faculty.findById(facultyId); 
  const course = await Course.findById(courseId);

  if (!faculty) {
    res.status(404);
    throw new Error('Faculty not found for the given ID');
  }
  if (!course) {
    res.status(404);
    throw new Error('Course not found for the given ID');
  }

  const alreadySubmitted = await Feedback.findOne({
    student: req.student._id,
    course: courseId
  });

  if (alreadySubmitted) {
    res.status(400); // Bad Request
    throw new Error('You have already submitted feedback for this course.');
  }
  // --- END FIX ---

  const feedback = await Feedback.create({
    student: req.student._id,
    faculty: faculty._id,   // Use the Mongoose ObjectId
    course: course._id,     // Use the Mongoose ObjectId
    ratings,
    comments,
  });

  res.status(201).json(feedback);
});

// @desc    Get previous feedback for the logged-in student
// @route   GET /api/feedback/previous
// @access  Private (Student)
const getPreviousFeedback = asyncHandler(async (req, res) => {
  if (!req.student) {
    res.status(401);
    throw new Error('Not authorized, student not found');
  }

  const feedback = await Feedback.find({ student: req.student._id })
    .populate('faculty', 'name facultyId department')
    .populate('course', 'title courseCode semester')
    .sort({ createdAt: -1 });

  res.status(200).json(feedback);
});

// --- 3. ADDED NEW FUNCTION ---
// @desc    Get a student's pending feedback list
// @route   GET /api/feedback/pending
// @access  Private (Student)
const getPendingFeedback = asyncHandler(async (req, res) => {
  // 1. Get student and their enrolled courses (and populate faculty info)
  const student = await Student.findById(req.student._id).populate({
    path: 'enrolledCourses',
    populate: { 
      path: 'faculty', 
      model: 'Faculty', 
      select: 'name department imageUrl' // Select fields you want to show
    }
  });

  if (!student) {
    res.status(404);
    throw new Error('Student not found');
  }

  // 2. Get feedback this student has already given
  const givenFeedback = await Feedback.find({ student: req.student._id });
  // Create a Set of course IDs they've already reviewed
  const givenCourseIds = new Set(
    givenFeedback.map(fb => fb.course.toString())
  );

  // 3. Filter the enrolled courses
  const pendingCourses = student.enrolledCourses.filter(
    course => !givenCourseIds.has(course._id.toString())
  );
  
  res.status(200).json(pendingCourses);
});
// --- END NEW FUNCTION ---




export {
  submitFeedback,
  getPreviousFeedback,
  getPendingFeedback, // <-- 4. EXPORTED NEW FUNCTION
};