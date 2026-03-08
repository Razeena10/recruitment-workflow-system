const express = require("express");
const router = express.Router();
const Trainee = require("../models/Trainee");
const { protect, authorize } = require("../middleware/authMiddleware");

// Create trainee (Manager only)
router.post("/", protect, authorize("manager"), async (req, res) => {
  try {
    const trainee = await Trainee.create(req.body);
    res.status(201).json(trainee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all trainees
router.get("/", protect, async (req, res) => {
  try {
    const trainees = await Trainee.find()
      .populate("trainings")
      .populate("project", "name");
    res.json(trainees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single trainee
router.get("/:id", protect, async (req, res) => {
  try {
    const trainee = await Trainee.findById(req.params.id)
      .populate("trainings")
      .populate("project");
    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found" });
    }
    res.json(trainee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update trainee
router.put("/:id", protect, authorize("manager"), async (req, res) => {
  try {
    const trainee = await Trainee.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found" });
    }
    res.json(trainee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete trainee
router.delete("/:id", protect, authorize("manager"), async (req, res) => {
  try {
    const trainee = await Trainee.findByIdAndDelete(req.params.id);
    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found" });
    }
    res.json({ message: "Trainee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
