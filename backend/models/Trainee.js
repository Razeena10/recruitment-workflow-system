const mongoose = require("mongoose");

const TraineeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  skills: [{ type: String }],
  status: {
    type: String,
    enum: ["available", "in-training", "shortlisted", "offered", "hired", "rejected"],
    default: "available"
  },
  trainings: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Training"
  }],
  certifications: [{ type: String }],
  resume: { type: String },
  project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Project"
  }
}, { timestamps: true });

module.exports = mongoose.model("Trainee", TraineeSchema);
