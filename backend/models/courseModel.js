import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  courseCode: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  semester: { type: Number, required: true },
  faculty: { type: mongoose.Schema.Types.ObjectId, ref: 'Faculty' }, // Link to Faculty
  studentsEnrolled: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Student' }],
  studentsEnrolled: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Student' 
  }]
});

const Course = mongoose.model('Course', courseSchema);
export default Course;