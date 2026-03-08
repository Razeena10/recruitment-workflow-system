const express = require("express");
const router = express.Router();
const Client = require("../models/Client");
const { protect, authorize } = require("../middleware/authMiddleware");

// Create client (Manager only)
router.post("/", protect, authorize("manager"), async (req, res) => {
  try {
    const client = await Client.create({
      ...req.body,
      createdBy: req.user._id
    });
    res.status(201).json(client);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all clients
router.get("/", protect, async (req, res) => {
  try {
    const clients = await Client.find().populate("createdBy", "name email");
    res.json(clients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single client
router.get("/:id", protect, async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: "Client not found" });
    }
    res.json(client);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update client
router.put("/:id", protect, authorize("manager"), async (req, res) => {
  try {
    const client = await Client.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!client) {
      return res.status(404).json({ message: "Client not found" });
    }
    res.json(client);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete client
router.delete("/:id", protect, authorize("manager"), async (req, res) => {
  try {
    const client = await Client.findByIdAndDelete(req.params.id);
    if (!client) {
      return res.status(404).json({ message: "Client not found" });
    }
    res.json({ message: "Client deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
