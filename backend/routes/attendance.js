const express = require("express");
const router = express.Router();
const { Attendance } = require("../models/Others");
const { protect, authorizeRoles } = require("../middleware/auth");

router.get("/me", protect, authorizeRoles("student"), async (req, res) => {
  try {
    const records = await Attendance.find({ student: req.user._id }).sort("-date");
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/course/:course", protect, authorizeRoles("faculty"), async (req, res) => {
  try {
    const records = await Attendance.find({ course: req.params.course })
      .populate("student", "name");
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", protect, authorizeRoles("faculty"), async (req, res) => {
  try {
    const records = await Attendance.insertMany(
      req.body.map((r) => ({ ...r, faculty: req.user._id }))
    );
    res.status(201).json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
