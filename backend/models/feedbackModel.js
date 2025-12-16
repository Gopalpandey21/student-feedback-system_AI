import mongoose from 'mongoose';

const feedbackSchema = mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true,
  },
  faculty: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Faculty',
    required: true,
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true,
  },
  // --- CHANGE 1: Make ratings flexible ---
  // Instead of listing specific fields, we allow an Object with any keys
  ratings: {
    type: Map, 
    of: Number, // Values must be numbers (1-5)
    required: true
  },
  // --- CHANGE 2: Ensure this matches frontend (comments vs comment) ---
  comments: {
    type: String,
    default: ""
  },
}, {
  timestamps: true,
});
feedbackSchema.index({ student: 1, course: 1 }, { unique: true });
const Feedback = mongoose.model('Feedback', feedbackSchema);
export default Feedback;