const mongoose = require("mongoose");

const noticeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    targetRole: { type: String, enum: ["all", "student", "faculty"], default: "all" },
    course: { type: String },
    priority: { type: String, enum: ["high", "medium", "low"], default: "medium" },
  },
  { timestamps: true }
);

const attendanceSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    course: { type: String, required: true },
    faculty: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    date: { type: Date, required: true },
    status: { type: String, enum: ["present", "absent"], required: true },
  },
  { timestamps: true }
);

const marksSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    subject: { type: String, required: true },
    examType: { type: String, enum: ["mid", "end", "assignment", "quiz"], required: true },
    marks: { type: Number, required: true },
    totalMarks: { type: Number, required: true },
    semester: { type: Number, required: true },
    faculty: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const feesSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    amount: { type: Number, required: true },
    semester: { type: Number, required: true },
    dueDate: { type: Date, required: true },
    paidDate: { type: Date },
    status: { type: String, enum: ["paid", "pending", "overdue"], default: "pending" },
    paymentMethod: { type: String, enum: ["online", "cash", "cheque"] },
    transactionId: { type: String },
  },
  { timestamps: true }
);

module.exports.Notice = mongoose.model("Notice", noticeSchema);
module.exports.Attendance = mongoose.model("Attendance", attendanceSchema);
module.exports.Marks = mongoose.model("Marks", marksSchema);
module.exports.Fees = mongoose.model("Fees", feesSchema);
