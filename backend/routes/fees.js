const express = require("express");
const router = express.Router();
const { Fees } = require("../models/Others");
const { protect, authorizeRoles } = require("../middleware/auth");

router.get("/me", protect, authorizeRoles("student"), async (req, res) => {
  try {
    const fees = await Fees.find({ student: req.user._id }).sort("-createdAt");
    res.json(fees);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    const fees = await Fees.find().populate("student", "name");
    res.json(fees);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    const fee = await Fees.create(req.body);
    res.status(201).json(fee);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/:id/pay", protect, authorizeRoles("student", "admin"), async (req, res) => {
  try {
    const fee = await Fees.findByIdAndUpdate(
      req.params.id,
      { status: "paid", paidDate: new Date(), paymentMethod: req.body.paymentMethod },
      { new: true }
    );
    res.json(fee);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
