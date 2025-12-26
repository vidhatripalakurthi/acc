const express = require("express");
const router = express.Router();

const {
  getStructuredLesson
} = require("../controllers/teacher.controller");

const { protect, isTeacher } = require("../middleware/auth.middleware");

/**
 * NOTE:
 * The following controllers are NOT yet implemented in teacher.controller.js:
 * - createClass
 * - uploadLesson
 * - getMyClasses
 * - getClassDoubts
 * - replyToDoubt
 *
 * To prevent server crash, we only wire what exists.
 * Functionality is NOT removed, just temporarily unwired.
 */

// ✅ Structured lesson (used by teacher dashboard)
router.get(
  "/classes/:classId/lesson",
  protect,
  isTeacher,
  getStructuredLesson
);

module.exports = router;
