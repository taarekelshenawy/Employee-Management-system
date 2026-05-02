const mongoose = require("mongoose");

const payslipSchema = new mongoose.Schema(
  {
   
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: [true, "employee is required"]
    },
    netslaary: {
      type: Number,
      required: [true, "netslaary is required"],
      min: [0, "netslaary cannot be negative"]
    },
    basicsalary: {
      type: Number,
      required: [true, "basicsalary is required"],
      min: [0, "basicsalary cannot be negative"]
    },
    month: {
      type: Number,
      required: [true, "month is required"],
      min: [1, "month must be between 1 and 12"],
      max: [12, "month must be between 1 and 12"]
    },
    year: {
      type: Number,
      required: [true, "year is required"],
      min: [1900, "invalid year"]
    },
    allowances: {
      type: Number,
      default: 0,
      min: [0, "allowances cannot be negative"]
    },
    deductions: {
      type: Number,
      default: 0,
      min: [0, "deductions cannot be negative"]
    }
  },
  { timestamps: true }
);

payslipSchema.index({ employee: 1, month: 1, year: 1 }, { unique: true });

module.exports = mongoose.model("Payslip", payslipSchema);
