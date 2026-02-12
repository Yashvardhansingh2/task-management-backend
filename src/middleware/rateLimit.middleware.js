const rateLimit = require("express-rate-limit");

// Strict limiter for auth routes
exports.authLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 5, // max 5 requests
  message: {
    success: false,
    message: "Too many auth attempts. Try again later."
  }
});

// General API limiter
exports.apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // max 100 requests
  message: {
    success: false,
    message: "Too many requests. Please slow down."
  }
});