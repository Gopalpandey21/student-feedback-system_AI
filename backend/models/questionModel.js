import mongoose from 'mongoose';

const questionSchema = mongoose.Schema({
  text: {
    type: String,
    required: true,
  },
  // 'type' helps frontend decide if it's a star rating or a text box
  type: {
    type: String,
    required: true,
    enum: ['rating', 'text'], 
  },
  // 'keyName' will be used internally for state management on frontend
  keyName: {
      type: String,
      required: true,
      unique: true
  },
  // To ensure questions appear in specific order
  order: {
    type: Number,
    default: 0,
  }
}, {
  timestamps: true,
});

const Question = mongoose.model('Question', questionSchema);
export default Question;