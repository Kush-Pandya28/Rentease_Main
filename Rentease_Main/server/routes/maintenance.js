const express = require("express");
const MaintenanceRequest = require("../models/MaintenanceRequest");
const { auth } = require("../middleware/auth");

const router = express.Router();

// POST /api/maintenance — create a new request
router.post("/", auth, async (req, res) => {
  try {
    const { product, description, priority } = req.body;
    if (!product || !description) {
      return res.status(400).json({ message: "Product and description are required." });
    }

    const request = await MaintenanceRequest.create({
      user: req.user._id,
      product,
      description,
      priority: priority || "medium",
      status: "pending",
    });

    res.status(201).json(request);
  } catch (error) {
    console.error("Create maintenance request error:", error);
    res.status(500).json({ message: "Server error creating request." });
  }
});

// GET /api/maintenance — get current user's requests
router.get("/", auth, async (req, res) => {
  try {
    const requests = await MaintenanceRequest.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    console.error("Get maintenance requests error:", error);
    res.status(500).json({ message: "Server error fetching requests." });
  }
});

module.exports = router;
