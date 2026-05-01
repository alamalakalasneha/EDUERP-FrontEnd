const express = require("express");
const router = express.Router();
const { Marks } = require("../models/Others");
const { protect, authorizeRoles } = require("../middleware/auth");

router.get("/me", protect, authorizeRoles("student"), async (req, res) => {
  try {
    const marks = await Marks.find({ student: req.user._id });
    res.json(marks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", protect, authorizeRoles("faculty", "admin"), async (req, res) => {
  try {
    const mark = await Marks.create({ ...req.body, faculty: req.user._id });
    res.status(201).json(mark);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
