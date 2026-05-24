const asyncHandler = require('express-async-handler');
const appError = require('../utils/appError');
const Employee = require("../models/employeeModel");
const Attendance = require("../models/attendanceModel");
const Department = require('../utils/Department');
const Leave = require('../models/LeaveApplicationModel')


exports.getDashboardStats = asyncHandler(async (req, res, next) => {
    const user = req.user;
  
    // Admin Dashboard
    if (user.role === "admin") {
      const [
        totalEmployees,
        totalAttendance,
        pendingLeaves,
        totalDepartments,
      ] = await Promise.all([
        Employee.countDocuments({ isDeleted: false }),
        Attendance.countDocuments(),
        Leave.countDocuments({ status: "pending" }),
    
      ]);
  
      return res.status(200).json({
        success: true,
        data: {
          totalEmployees,
          totalAttendance,
          pendingLeaves,
          totalDepartments:Department.length,
        },
      });
    }
    // Employee Dashboard
    const employee=await Employee.findOne({user:user._id});
    const [myAttendance, myPendingLeaves] = await Promise.all([
       
      Attendance.countDocuments({ employee: user._id }),
      
      Leave.countDocuments({
        employee:employee._id,
        status: "Pending",
      }),
    ]);
  
    return res.status(200).json({
      success: true,
      data: {
        myAttendance,
        myPendingLeaves,
      },
    });
  });