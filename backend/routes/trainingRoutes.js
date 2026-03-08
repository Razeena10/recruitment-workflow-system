const express = require("express");
const router = express.Router();
const Training = require("../models/Training");
const { protect, authorize } = require("../middleware/authMiddleware");

// Create training (Manager only)
router.post("/", protect, authorize("manager"), async (req, res) => {
  try {
    const training = await Training.create(req.body);
    res.status(201).json(training);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all trainings
router.get("/", protect, async (req, res) => {
  try {
    const trainings = await Training.find()
      .populate("vendor", "name specialization")
      .populate("project", "name");
    res.json(trainings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single training
router.get("/:id", protect, async (req, res) => {
  try {
    const training = await Training.findById(req.params.id)
      .populate("vendor")
      .populate("project");
    if (!training) {
      return res.status(404).json({ message: "Training not found" });
    }
    res.json(training);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update training
router.put("/:id", protect, authorize("manager"), async (req, res) => {
  try {
    const training = await Training.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!training) {
      return res.status(404).json({ message: "Training not found" });
    }
    res.json(training);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete training
router.delete("/:id", protect, authorize("manager"), async (req, res) => {
  try {
    const training = await Training.findByIdAndDelete(req.params.id);
    if (!training) {
      return res.status(404).json({ message: "Training not found" });
    }
    res.json({ message: "Training deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
