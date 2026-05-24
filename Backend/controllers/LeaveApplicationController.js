const asyncHandler=require('express-async-handler');
const appError=require('../utils/appError');
const LeaveApplication=require('../models/LeaveApplicationModel');
const Employee = require('../models/employeeModel')

exports.Leave=asyncHandler(async(req,res,next)=>{
    const employeeId=req.user._id;
    const employee = await Employee.findOne({user:employeeId});
    if(!employee){
        return next(new appError('the employee dont found',404))
    }
    
    const {reason,fromDate,toDate,leaveType}=req.body;
    const startDate = new Date(fromDate);
    const endDate = new Date(toDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
        return next(new appError('invalid leave dates',400))
    }

    if(startDate < today){
        return next(new appError('the date must be in future',400))
    }

    if(endDate < startDate){
        return next(new appError('toDate must be after or equal to fromDate',400))
    }

    const leave = await LeaveApplication.create({
        employee:employee._id,
        leaveType,
        fromDate:startDate,
        toDate:endDate,
        reason,
        status:'Pending'
    })
    res.status(201).json({
          status:'success',
        data:leave
    })
})

exports.getLeaves = asyncHandler(async (req, res, next) => {

    let leaves;

    // لو Admin
    if (req.user.role === "admin") {

        leaves = await LeaveApplication.find()
            .populate("employee")
            .sort({ createdAt: -1 });

    } else {

        // لو Employee
        const employee = await Employee.findOne({ user: req.user._id });

        if (!employee) {
            return next(new appError("Employee not found", 404));
        }

        leaves = await LeaveApplication.find({
            employee: employee._id,
        }).sort({ createdAt: -1 });
    }

    res.status(200).json({
        status: "success",
        results: leaves.length,
        data: leaves,
    });
});

exports.updateLeaveStatus = asyncHandler(async (req, res, next) => {
    // const employeeId = req.user._id;
    // const employee = await Employee.findOne({ user: employeeId });

    // if (!employee) {
    //     return next(new appError('the employee dont found', 404));
    // }

    const leave = await LeaveApplication.findOne({ _id: req.params.id});
    if (!leave) {
        return next(new appError('leave request not found', 404));
    }

    const { status } = req.body;
    if (!status) {
        return next(new appError('status is required', 400));
    }

    if (!['Pending', 'Approved', 'Rejected'].includes(status)) {
        return next(new appError('invalid status value', 400));
    }

    leave.status = status;
    await leave.save();

    res.status(200).json({
        status: 'success',
        data: leave
    });
});


