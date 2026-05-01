const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    studentId: { type: String, required: true, unique: true },
    department: { type: String, required: true },
    semester: { type: Number, required: true },
    year: { type: Number, required: true },
    cgpa: { type: Number, default: 0 },
    enrolledCourses: [{ type: String }],
    address: { type: String },
    dateOfBirth: { type: Date },
    guardianName: { type: String },
    guardianPhone: { type: String },
    status: { type: String, enum: ["active", "suspended", "graduated"], default: "active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
