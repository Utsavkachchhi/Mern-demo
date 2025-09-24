// Custom Error class for Express error handling
class AppError extends Error {
  constructor(statusCode,message) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
