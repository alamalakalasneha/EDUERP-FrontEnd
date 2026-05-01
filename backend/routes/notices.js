const express = require("express");
const router = express.Router();
const { Notice } = require("../models/Others");
const { protect, authorizeRoles } = require("../middleware/auth");

router.get("/", protect, async (req, res) => {
  try {
    const notices = await Notice.find({
      $or: [{ targetRole: "all" }, { targetRole: req.user.role }],
    }).populate("author", "name role").sort("-createdAt");
    res.json(notices);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", protect, authorizeRoles("faculty", "admin"), async (req, res) => {
  try {
    const notice = await Notice.create({ ...req.body, author: req.user._id });
    res.status(201).json(notice);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:id", protect, authorizeRoles("faculty", "admin"), async (req, res) => {
  try {
    await Notice.findByIdAndDelete(req.params.id);
    res.json({ message: "Notice deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
