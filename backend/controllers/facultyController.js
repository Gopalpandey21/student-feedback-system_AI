import Faculty from '../models/facultyModel.js';

// @desc    Get all faculty
// @route   GET /api/faculty
// @access  Public
const getFaculty = async (req, res) => {
  try {
    // Find all faculty and sort them by averageRating in descending order
    const faculty = await Faculty.find({}).sort({ averageRating: -1 });
    res.status(200).json(faculty);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export { getFaculty };