const express = require("express");
const router = express.Router();
const Interview = require("../models/Interview");
const Trainee = require("../models/Trainee");
const { protect } = require("../middleware/authMiddleware");

// Create interview
router.post("/", protect, async (req, res) => {
  try {
    const interview = await Interview.create({
      ...req.body,
      interviewedBy: req.user._id
    });
    res.status(201).json(interview);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all interviews
router.get("/", protect, async (req, res) => {
  try {
    const interviews = await Interview.find()
      .populate("trainee", "name email skills")
      .populate("project", "name type")
      .populate("interviewedBy", "name email");
    res.json(interviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single interview
router.get("/:id", protect, async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id)
      .populate("trainee")
      .populate("project")
      .populate("interviewedBy");
    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }
    res.json(interview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update interview status (shortlist, offer, hire)
router.put("/:id", protect, async (req, res) => {
  try {
    const interview = await Interview.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    // Update trainee status based on interview status
    if (interview.status === "shortlisted" || interview.status === "offered" || interview.status === "hired") {
      await Trainee.findByIdAndUpdate(interview.trainee, { status: interview.status });
    }

    res.json(interview);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete interview
router.delete("/:id", protect, async (req, res) => {
  try {
    const interview = await Interview.findByIdAndDelete(req.params.id);
    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }
    res.json({ message: "Interview deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
