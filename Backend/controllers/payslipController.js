const asyncHandler = require("express-async-handler");
const Payslip = require("../models/payslipModel");
const Employee = require("../models/employeeModel");
const appError = require("../utils/appError");

const createSlip = asyncHandler(async (req, res, next) => {
  try {
    const { employee, netslaary, basicsalary, month, year, allowances, deductions } = req.body;

    if (!employee || netslaary === undefined || basicsalary === undefined || !month || !year) {
      return next(new appError("Missing required fields", 400, "Fail"));
    }

    const payslip = await Payslip.create({
      employee,
      netslaary,
      basicsalary,
      month,
      year,
      allowances,
      deductions
    });

    return res.status(201).json({
      success: true,
      data: payslip
    });
  } catch (error) {
    if (error.code === 11000) {
      return next(new appError("Payslip already exists for this employee in the selected month and year", 409, "Fail"));
    }

    return next(error);
  }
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

const getPayslipById = asyncHandler(async (req, res, next) => {
  const payslip = await Payslip.findById(req.params.id).populate("employee", "firstName lastName email");

  if (!payslip) {
    return next(new appError("Payslip not found", 404, "Fail"));
  }

  if (req.user.role === "employee") {
    const employee = await Employee.findOne({ user: req.user._id });

    if (!employee) {
      return next(new appError("Employee profile not found", 404, "Fail"));
    }

    if (payslip.employee._id.toString() !== employee._id.toString()) {
      return next(new appError("you cant access this route", 403, "Fail"));
    }
  } else if (req.user.role !== "admin") {
    return next(new appError("you cant access this route", 403, "Fail"));
  }

  return res.status(200).json({
    success: true,
    data: payslip
  });
});

module.exports = {
  createSlip,
  getPayslip,
  getPayslipById
};
