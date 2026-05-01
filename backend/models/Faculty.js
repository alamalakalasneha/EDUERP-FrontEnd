const mongoose = require("mongoose");

const facultySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    facultyId: { type: String, required: true, unique: true },
    department: { type: String, required: true },
    designation: { type: String, required: true },
    qualification: { type: String },
    experience: { type: Number, default: 0 },
    specialization: { type: String },
    courses: [{ type: String }],
    bio: { type: String },
    status: { type: String, enum: ["active", "on-leave", "inactive"], default: "active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Faculty", facultySchema);
