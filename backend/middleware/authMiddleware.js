import jwt from 'jsonwebtoken';
import asyncHandler from 'express-async-handler';
import Student from '../models/studentModel.js';
import Admin from '../models/adminModel.js'; // Import Admin model

// Protect Student routes
const protect = asyncHandler(async (req, res, next) => {
  let token;
  // --- CORRECTED: Student token should be in 'jwtStudent' cookie ---
  token = req.cookies.jwtStudent; 

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Check if it's a student token
      if (decoded.userType === 'student') {
        req.student = await Student.findById(decoded.userId).select('-password');
        next();
      } else {
        res.status(401);
        throw new Error('Not authorized, token is not for a student');
      }
    } catch (error) {
      res.status(401);
      throw new Error('Not authorized, token failed');
    }
  } else {
    res.status(401);
    throw new Error('Not authorized, no token');
  }
});

// Protect Admin routes
const protectAdmin = asyncHandler(async (req, res, next) => {
  let token;
  // Admin token will be in 'jwtAdmin' cookie
  token = req.cookies.jwtAdmin; // This was already correct

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Check if it's an admin token
      if (decoded.userType === 'admin') {
        req.admin = await Admin.findById(decoded.userId).select('-password');
        next();
      } else {
        res.status(401);
        throw new Error('Not authorized, token is not for an admin');
      }
    } catch (error) {
      res.status(401);
      throw new Error('Not authorized, token failed');
    }
  } else {
    res.status(401);
    throw new Error('Not authorized, no token');
  }
});

export { protect, protectAdmin };