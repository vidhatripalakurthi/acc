const jwt = require("jsonwebtoken");

/**
 * PROTECT MIDDLEWARE
 * ------------------
 * Verifies JWT token and attaches user info to request
 */
exports.protect = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Check if Authorization header exists
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Not authorized, token missing",
      });
    }

    // Extract token
    const token = authHeader.split(" ")[1];

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach decoded payload to request
    // decoded contains: { userId, role, iat, exp }
    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Not authorized, token invalid",
    });
  }
};

/**
 * TEACHER-ONLY MIDDLEWARE
 * ----------------------
 */
exports.isTeacher = (req, res, next) => {
  if (!req.user || req.user.role !== "teacher") {
    return res.status(403).json({
      message: "Access denied. Teachers only.",
    });
  }
  next();
};

/**
 * STUDENT-ONLY MIDDLEWARE
 * ----------------------
 */
exports.isStudent = (req, res, next) => {
  if (!req.user || req.user.role !== "student") {
    return res.status(403).json({
      message: "Access denied. Students only.",
    });
  }
  next();
};
