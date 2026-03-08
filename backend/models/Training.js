const mongoose = require("mongoose");

const TrainingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: {
    type: String,
    enum: ["Computer Skills", "Business Skills", "Logic Skills"],
    required: true
  },
  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Vendor",
    required: true
  },
  payment: {
    type: String,
    enum: ["ABC", "Client", "Trainee"],
    required: true
  },
  certification: { type: Boolean, default: false },
  duration: { type: String },
  cost: { type: Number },
  project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Project"
  }
}, { timestamps: true });

module.exports = mongoose.model("Training", TrainingSchema);
