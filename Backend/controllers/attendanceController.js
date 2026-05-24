const Attendance = require("../models/attendanceModel");
// const asyncHandler = require('express-async-handler');
const Employee = require("../models/employeeModel");
const appError = require("../utils/appError")


//check in
//post api/checkin
exports.checkIn = async (req, res) => {
  try {
    const employeeId = req.user._id;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let attendance = await Attendance.findOne({
      employee: employeeId,
      date: today,
    });

    if (attendance && attendance.checkIn) {
      return res.status(400).json({
        message: "Already checked in today",
      });
    }

    if (!attendance) {
      attendance = new Attendance({
        employee: employeeId,
        date: today,
        checkIn: new Date(),
      });
    } else {
      attendance.checkIn = new Date();
    }

    await attendance.save();

    res.status(200).json({
      message: "Checked in successfully",
      attendance,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//  chekout 
// post/api/chekout
exports.checkOut = async (req, res) => {
    try {
      const employeeId = req.user._id;
  
      const today = new Date();
      today.setHours(0, 0, 0, 0);
  
      const attendance = await Attendance.findOne({
        employee: employeeId,
        date: today,
      });
  
      if (!attendance) {
        return res.status(404).json({
          message: "No check-in found for today",
        });
      }
  
      if (!attendance.checkIn) {
        return res.status(400).json({
          message: "You must check in first",
        });
      }
  
      if (attendance.checkOut) {
        return res.status(400).json({
          message: "Already checked out today",
        });
      }
  
      // تسجيل وقت الخروج
      attendance.checkOut = new Date();
  
      // حساب ساعات العمل
      const diff = attendance.checkOut - attendance.checkIn;
      const hours = diff / (1000 * 60 * 60);
  
      attendance.workingHours = hours;
  
      // تحديد الحالة (Late مثال بسيط)
      const startTime = new Date(today);
      startTime.setHours(9, 0, 0);
  
      if (attendance.checkIn > startTime) {
        attendance.status = "Late";
      }
  
      // تحديد نوع الحضور
      if (hours >= 7) {
        attendance.attendanceType = "Full Day";
      } else if (hours >= 5) {
        attendance.attendanceType = "Three Quarter";
      } else if (hours >= 3) {
        attendance.attendanceType = "Half Day";
      } else {
        attendance.attendanceType = "Short Day";
      }
  
      await attendance.save();
  
      res.status(200).json({
        message: "Checked out successfully",
        attendance,
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  exports.getAllAttendance = async (req, res) => {
    try {
      const attendance = await Attendance.find({employee:req.user._id})
        .populate("employee", "firstName lastName email")
        .sort({ date: -1 });
  
      if (!attendance.length) {
        return res.status(404).json({
          message: "No attendance records found",
        });
      }
  
      res.status(200).json({
        message: "All attendance fetched successfully",
        count: attendance.length,
        attendance,
      });
  
    } catch (err) {
      res.status(500).json({
        message: err.message,
      });
    }
  };