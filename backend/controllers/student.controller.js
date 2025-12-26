const mongoose = require("mongoose");
const Lesson = require("../models/Lesson");
const Class = require("../models/Class");
const Doubt = require("../models/Doubt");
const User = require("../models/User");

/**
 * GET CLASSES BY TEACHER EMAIL
 * (Used by mute / deaf students – unchanged)
 */
exports.getClassesByTeacherEmail = async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ message: "Teacher email required" });
    }

    const teacher = await User.findOne({ email, role: "teacher" });
    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    const classes = await Class.find({ teacherId: teacher._id })
      .sort({ createdAt: -1 });

    res.json(classes);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch classes" });
  }
};

/**
 * GET ALL CLASSES (Blind students)
 * ✅ NECESSARY FIX: include teacherEmail
 */
exports.getAllClassesForBlind = async (req, res) => {
  try {
    const classes = await Class.find()
      .sort({ createdAt: -1 })
      .populate("teacherId", "name email");

    res.json(
      classes.map(cls => ({
        _id: cls._id,
        topic: cls.topic,
        teacherName: cls.teacherId?.name || "Teacher",
        teacherEmail: cls.teacherId?.email || ""
      }))
    );
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch classes" });
  }
};

/**
 * GET STRUCTURED LESSON BY CLASS
 */
exports.getStructuredLesson = async (req, res) => {
  try {
    const { classId } = req.params;

    const lesson = await Lesson.findOne({ classId })
      .sort({ createdAt: -1 });

    const classData = await Class.findById(classId);

    if (!lesson || !classData) {
      return res.status(404).json({ message: "Lesson not found" });
    }

    res.json({
      topic: classData.topic,
      sections: lesson.structuredSections
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch lesson" });
  }
};

/**
 * SUBMIT TEXT DOUBT (Mute / Deaf)
 */
exports.submitTextDoubt = async (req, res) => {
  try {
    const { classId, message } = req.body;

    if (!classId || !message) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const doubt = await Doubt.create({
      classId,
      studentId: req.user.userId,
      type: "text",
      message
    });

    res.status(201).json({
      message: "Doubt submitted",
      doubtId: doubt._id
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to submit doubt" });
  }
};

/**
 * GET STUDENT DOUBTS WITH TEACHER REPLIES
 */
exports.getMyDoubts = async (req, res) => {
  try {
    const { classId } = req.params;

    const doubts = await Doubt.find({
      classId,
      studentId: req.user.userId
    }).sort({ createdAt: -1 });

    res.json(doubts);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch doubts" });
  }
};
