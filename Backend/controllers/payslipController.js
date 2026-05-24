const asyncHandler = require("express-async-handler");
const Payslip = require("../models/payslipModel");
const Employee = require("../models/employeeModel");
const appError = require("../utils/appError");

const createSlip = asyncHandler(async (req, res, next) => {
  const {
    employee,
    netSalary,
    basicSalary,
    month,
    year,
    allowances = 0,
    deductions = 0
  } = req.body;

  // 1) Validate required fields
  if (
    !employee ||
    netSalary == null ||
    basicSalary == null ||
    month == null ||
    year == null
  ) {
    return next(new appError("Missing required fields", 400));
  }

  // 2) Check if employee exists
  const empExists = await Employee.findById(employee);
  if (!empExists) {
    return next(new appError("Employee not found", 404));
  }

  // 3) Create payslip
  const payslip = await Payslip.create({
    employee,
    netSalary,
    basicSalary,
    month,
    year,
    allowances,
    deductions
  });

  res.status(201).json({
    success: true,
    data: payslip
  });
});

const getPayslip = asyncHandler(async (req, res, next) => {
  const filter = {};

  if (req.user.role === "employee") {
    const employee = await Employee.findOne({ user: req.user._id });

    if (!employee) {
      return next(new appError("Employee profile not found", 404, "Fail"));
    }

    filter.employee = employee._id;
  } else if (req.user.role !== "admin") {
    return next(new appError("you cant access this route", 403, "Fail"));
  }

  const payslips = await Payslip.find(filter)
    .populate("employee", "firstName lastName email")
    .sort({ year: -1, month: -1, createdAt: -1 });

  return res.status(200).json({
    success: true,
    count: payslips.length,
    data: payslips
  });
});



module.exports = {
  createSlip,
  getPayslip,
  // getPayslipById
};
