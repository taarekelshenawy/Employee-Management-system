const mongoose = require('mongoose');
const { schema } = require('./employeeModel');

const leaveApplicationSchema = new mongoose.Schema(
    {
      employee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true,
      },
  
      leaveType: {
        type: String,
        enum: ["Sick Leave", "Annual Leave", "Casual Leave", "Unpaid Leave"],
        required: true,
      },
  
      fromDate: {
        type: Date,
        required: true,
      },
  
      toDate: {
        type: Date,
        required: true,
      },
  
      reason: {
        type: String,
        required: true,
      },
  
      status: {
        type: String,
        enum: ["Pending", "Approved", "Rejected"],
        default: "Pending",
      },
  
    },
    { timestamps: true }
  );

  module.exports=mongoose.model('LeaveApplication',leaveApplicationSchema)