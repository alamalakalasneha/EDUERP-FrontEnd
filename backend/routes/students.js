const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Student = require("../models/Student");
const { protect, authorizeRoles } = require("../middleware/auth");

// GET /api/students - admin only
router.get("/", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    const students = await Student.find().populate("user", "name email phone");
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/students/me - student profile
router.get("/me", protect, authorizeRoles("student"), async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user._id }).populate("user", "name email phone");
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/students/me - update student profile
router.put("/me", protect, authorizeRoles("student"), async (req, res) => {
  try {
    const student = await Student.findOneAndUpdate(
      { user: req.user._id },
      req.body,
      { new: true }
    );
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/students/:id - admin only
router.delete("/:id", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
