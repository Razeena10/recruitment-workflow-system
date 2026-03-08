const express = require("express");
const router = express.Router();
const Project = require("../models/Project");
const { protect, authorize } = require("../middleware/authMiddleware");

// Create project (Manager only)
router.post("/", protect, authorize("manager"), async (req, res) => {
  try {
    const project = await Project.create({
      ...req.body,
      createdBy: req.user._id
    });
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all projects
router.get("/", protect, async (req, res) => {
  try {
    let query = {};
    
    // If client role, filter by their clientId
    if (req.user.role === "client" && req.user.clientId) {
      query.client = req.user.clientId;
    }

    const projects = await Project.find(query)
      .populate("client", "name company")
      .populate("trainings")
      .populate("createdBy", "name email");
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single project
router.get("/:id", protect, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate("client")
      .populate({
        path: "trainings",
        populate: { path: "vendor" }
      });
    
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Check if client can access this project
    if (req.user.role === "client" && project.client._id.toString() !== req.user.clientId.toString()) {
      return res.status(403).json({ message: "Not authorized to access this project" });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update project
router.put("/:id", protect, authorize("manager"), async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { 
      new: true,
      runValidators: true 
    });
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(project);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete project
router.delete("/:id", protect, authorize("manager"), async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json({ message: "Project deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
