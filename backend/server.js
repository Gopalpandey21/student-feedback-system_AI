import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser'; // Import cookie-parser
import connectDB from './config/db.js';
// ... all your other imports
import adminRoutes from './routes/adminRoutes.js'; // Import admin routes
import questionRoutes from './routes/questionRoutes.js';

// ... all your other app.use()
 // Use admin routes
import courseRoutes from './routes/courseRoutes.js'; // <-- 1. Naya route import karein
import studentRoutes from './routes/studentRoutes.js';
import facultyRoutes from './routes/facultyRoutes.js'; // Import faculty routes
import feedbackRoutes from './routes/feedbackRoutes.js'; // Import feedback routes

dotenv.config(); // Load variables from .env file

connectDB();


const port = process.env.PORT || 5000;
const app = express();


// --- Middleware ---
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); // Add cookie parser middleware
app.use('/api/admin', adminRoutes);
app.use('/api/courses', courseRoutes);
// --- API Routes ---
app.get('/', (req, res) => {
  res.send('API is running...');
});

app.use(cors({
  origin: 'http://localhost:5173', // Allow your frontend to make requests
  credentials: true,                // Allow cookies to be sent
}));

app.use('/api/students', studentRoutes);
app.use('/api/faculty', facultyRoutes); // Use faculty routes
app.use('/api/feedback', feedbackRoutes); // Use feedback routes
app.use('/api/questions', questionRoutes); // Register the new route

// --- Start Server ---
app.listen(port, () => console.log(`Server running on port ${port}`));