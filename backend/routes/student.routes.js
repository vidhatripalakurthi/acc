const express = require("express");
const router = express.Router();

const {
  getClassesByTeacherEmail,
  getStructuredLesson,
  submitTextDoubt,
  getMyDoubts
} = require("../controllers/student.controller");

const { protect, isStudent } = require("../middleware/auth.middleware");

router.get(
  "/classes-by-teacher",
  protect,
  isStudent,
  getClassesByTeacherEmail
);

router.get(
  "/lesson/:classId",
  protect,
  isStudent,
  getStructuredLesson
);

router.get(
  "/my-doubts/:classId",
  protect,
  isStudent,
  getMyDoubts
);

router.post(
  "/submit-doubt",
  protect,
  isStudent,
  submitTextDoubt
);

module.exports = router;
