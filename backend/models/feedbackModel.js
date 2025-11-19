import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  faculty: { type: mongoose.Schema.Types.ObjectId, ref: 'Faculty', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  isAnonymous: { type: Boolean, default: false },
  ratings: {
    lectureClarity: { type: Number, required: true },
    subjectKnowledge: { type: Number, required: true },
    fairnessOfGrading: { type: Number, required: true },
    helpfulness: { type: Number, required: true },
    engagement: { type: Number, required: true },
    punctuality: { type: Number, required: true },
  },
  comment: { type: String },
}, {
  timestamps: true // Adds createdAt and updatedAt timestamps
});

const Feedback = mongoose.model('Feedback', feedbackSchema);
export default Feedback;