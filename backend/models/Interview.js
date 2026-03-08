const mongoose = require("mongoose");

const InterviewSchema = new mongoose.Schema({
  trainee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Trainee",
    required: true
  },
  project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Project",
    required: true
  },
  status: {
    type: String,
    enum: ["scheduled", "completed", "shortlisted", "offered", "hired", "rejected"],
    default: "scheduled"
  },
  scheduledDate: { type: Date, required: true },
  feedback: { type: String },
  rating: { type: Number, min: 0, max: 10 },
  interviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  offerLetter: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("Interview", InterviewSchema);
