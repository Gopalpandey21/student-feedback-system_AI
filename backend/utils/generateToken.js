// backend/utils/generateToken.js

import jwt from 'jsonwebtoken';

// Add cookieName parameter
const generateToken = (res, userId, userType, cookieName = 'jwt') => { 
  const token = jwt.sign({ userId, userType }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  });

  res.cookie(cookieName, token, { // Use the passed cookieName
    httpOnly: true,
    secure: process.env.NODE_ENV !== 'development', // Use secure cookies in production
    sameSite: 'strict', // Prevent CSRF attacks
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  });
};

export default generateToken;