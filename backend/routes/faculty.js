const express = require("express");
const router = express.Router();
const Faculty = require("../models/Faculty");
const { protect, authorizeRoles } = require("../middleware/auth");

// GET /api/faculty - students & admin can view
router.get("/", protect, async (req, res) => {
  try {
    const faculty = await Faculty.find().populate("user", "name email phone");
    res.json(faculty);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/faculty/me
router.get("/me", protect, authorizeRoles("faculty"), async (req, res) => {
  try {
    const faculty = await Faculty.findOne({ user: req.user._id }).populate("user", "name email phone");
    res.json(faculty);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/faculty/me
router.put("/me", protect, authorizeRoles("faculty"), async (req, res) => {
  try {
    const faculty = await Faculty.findOneAndUpdate(
      { user: req.user._id },
      req.body,
      { new: true }
    );
    res.json(faculty);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
