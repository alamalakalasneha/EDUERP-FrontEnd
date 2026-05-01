const express = require("express");
const router = express.Router();
const Assignment = require("../models/Assignment");
const { protect, authorizeRoles } = require("../middleware/auth");

// GET /api/assignments - get all (faculty sees own, students see all)
router.get("/", protect, async (req, res) => {
  try {
    const query = req.user.role === "faculty" ? { faculty: req.user._id } : {};
    const assignments = await Assignment.find(query).populate("faculty", "name");
    res.json(assignments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/assignments - faculty creates
router.post("/", protect, authorizeRoles("faculty"), async (req, res) => {
  try {
    const assignment = await Assignment.create({ ...req.body, faculty: req.user._id });
    res.status(201).json(assignment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/assignments/:id/submit - student submits
router.post("/:id/submit", protect, authorizeRoles("student"), async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) return res.status(404).json({ message: "Assignment not found" });

    const alreadySubmitted = assignment.submissions.find(
      (s) => s.student.toString() === req.user._id.toString()
    );
    if (alreadySubmitted)
      return res.status(400).json({ message: "Already submitted" });

    assignment.submissions.push({
      student: req.user._id,
      note: req.body.note,
      fileUrl: req.body.fileUrl,
    });
    await assignment.save();
    res.json({ message: "Assignment submitted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/assignments/:id/grade/:studentId - faculty grades
router.put("/:id/grade/:studentId", protect, authorizeRoles("faculty"), async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    const submission = assignment.submissions.find(
      (s) => s.student.toString() === req.params.studentId
    );
    if (!submission) return res.status(404).json({ message: "Submission not found" });

    submission.marks = req.body.marks;
    submission.feedback = req.body.feedback;
    submission.graded = true;
    await assignment.save();
    res.json({ message: "Graded successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/assignments/:id - faculty deletes
router.delete("/:id", protect, authorizeRoles("faculty", "admin"), async (req, res) => {
  try {
    await Assignment.findByIdAndDelete(req.params.id);
    res.json({ message: "Assignment deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
