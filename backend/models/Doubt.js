const mongoose = require("mongoose");

const doubtSchema = new mongoose.Schema(
  {
    classId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Class",
      required: true,
    },
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["text", "audio"],
      required: true,
    },
    message: {
      type: String,
      default: null,
    },
    audioPath: {
      type: String,
      default: null,
    },

    // ✅ ADD ONLY THIS
    reply: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doubt", doubtSchema);
