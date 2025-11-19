import mongoose from 'mongoose';

const facultySchema = new mongoose.Schema({
  facultyId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  imageUrl: { type: String },
  department: { type: String, required: true },
  averageRating: { type: Number, default: 0 },
  coursesTaught: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }]
});

const Faculty = mongoose.model('Faculty', facultySchema);
export default Faculty;