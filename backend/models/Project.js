const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  type: {
    type: String,
    enum: ["onsite", "offsite"],
    required: true
  },
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Client",
    required: true
  },
  trainings: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Training"
  }],
  workflow: { type: Object },
  status: {
    type: String,
    enum: ["draft", "active", "completed", "on-hold"],
    default: "draft"
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
}, { timestamps: true });

// Validation: Onsite projects must have at least 2 trainings
ProjectSchema.pre("save", function() {
  if (this.type === "onsite" && this.trainings.length < 2) {
    throw new Error("Onsite projects must have at least 2 trainings");
  }
});

module.exports = mongoose.model("Project", ProjectSchema);
