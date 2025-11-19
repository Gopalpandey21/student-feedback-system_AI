// backend/middleware/errorMiddleware.js

const errorHandler = (err, req, res, next) => {
  // Check for a status code on the response, otherwise default to 500 (Server Error)
  const statusCode = res.statusCode ? res.statusCode : 500;

  res.status(statusCode);

  res.json({
    message: err.message,
    // Only show the stack trace if we are not in production
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

module.exports = {
  errorHandler,
};