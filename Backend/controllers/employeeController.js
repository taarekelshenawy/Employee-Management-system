const asyncHandler = require('express-async-handler');
const appError = require('../utils/appError');
const Employee = require("../models/employeeModel");
const bcrypt = require('bcryptjs');
const User = require('../models/userModel');


// Get Employees
// Get/api/employess

const getEmployees = asyncHandler(async (req, res, next) => {
  const { search, department } = req.query;

  let filter = {
    isDeleted: false,
  };

  if (search) {
    filter.$or = [
      { firstName: { $regex: search, $options: "i" } },
      { lastName: { $regex: search, $options: "i" } },
    ];
  }

  if (department) {
    filter.department = department;
  }

  const employees = await Employee.find(filter)
    .sort({ createdAt: -1 })
    .populate("user", "email role");

  res.status(200).json({
    success: true,
    results: employees.length,
    data: employees,
  });
});



// Create Employees
// Post/api/employees

const createEmployee = asyncHandler(async (req, res, next) => {
  const {
    firstName,
    lastName,
    email,
    phone,
    password,
    department,
    position,
    salary,
    allowances,
    deductions,
    dateOfJoining,
    role,
    bio
  } = req.body;

  if (!firstName || !lastName || !email ||!password) {
    return next(new appError("Missing required fields", 400, 'Fail'));
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await User.create({
    email,
    password: hashedPassword,
    role: role || 'employee'
  });

  const newEmployee = await Employee.create({
    firstName,
    lastName,
    email,
    phone,
    department: department || 'Engineering',
    position,
    salary,
    allowances,
    deductions,
    dateOfJoining,
    bio,
    user:user._id
  });

  res.status(201).json({
    success: true,
    data: newEmployee
  });
});


// update Employees
// Patch/api/emplyees


const updateEmployee = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const {
    firstName,
    lastName,
    email,
    phone,
    password,
    department,
    position,
    salary,
    allowances,
    deductions,
    role,
    bio,
    status,
  } = req.body;

  const employee = await Employee.findById(id);

  if (!employee) {
    return next(new appError('there is no employee', 404, 'Fail'));
  }

  const updateUser = {};

  if (email) updateUser.email = email;
  if (role) updateUser.role = role;
  if (password) {
    updateUser.password = await bcrypt.hash(password, 12);
  }

  const updatedEmployee = await Employee.findByIdAndUpdate(
    id,
    {
      firstName,
      lastName,
      phone,
      department,
      position,
      salary,
      allowances,
      deductions,
      bio,
      status,
      ...updateUser
    },
    { new: true }
  );

  res.status(200).json({
    success: true,
    data: updatedEmployee
  });
});


const deleteEmployee = asyncHandler(async (req, res, next) => {
  // const employeeId = req.params.id;

  // const employee = await Employee.findByIdAndDelete(employeeId);

  // if (!employee) {
  //   return next(new appError("Employee not found", 404));
  // }

  // return res.status(200).json({
  //   success: true,
  //   result: "Employee deleted successfully",
  // });
    const employee = await Employee.findById(req.params.id);

  if (!employee) {
    return next(new appError("Employee not found", 404));
  }

  employee.isDeleted = true;
  await employee.save();

  return res.status(200).json({
    success: true,
    message: "Employee deactivated successfully",
  });
});

module.exports={
    getEmployees,
    createEmployee,
    updateEmployee,
    deleteEmployee,
}





















// const asyncHandler = require('express-async-handler');
// const appError = require('../utils/appError');
// const Employee = require('../models/employeeModel');
// const bcrypt = require('bcryptjs');
// const User = require('../models/userModel');

// const getEmployee = asyncHandler(async (req, res, next) => {
//     const {department}=req.query;
//     let filter = {};
//     if(department){
//         filter.department=department
//     }

//     const employees = await Employee.find(filter);
//     if(!employees){
//         return next(new appError("there is no data",401))
//     }
 
//   res.status(200).json({
//     status: 'success',
//     data: employees
//   });

// });



// const createEmployee = asyncHandler(async (req, res, next) => {

//     const {
//       firstName,
//       lastName,
//       email,
//       phone,
//       password,
//       department,
//       position,
//       salary,
//       dateOfJoining,
//       role,
//       bio
//     } = req.body;
  
//     if (!firstName || !lastName || !email || !password) {
//       return next(new appError("Missing required fields", 400));
//     }
  
//     // 1️⃣ create user
//     const hashed = await bcrypt.hash(password, 12);
  
//     const createdUser = await User.create({
//       email,
//       password: hashed,
//       role: role || 'Employee'
//     });
  
//     // 2️⃣ create employee
//     const employee = await Employee.create({
//       firstName,
//       lastName,
//       email,
//       phone,
//       department,
//       position,
//       salary,
//       dateOfJoining,
//       bio,
//       user: createdUser._id
//     });
  
//     return res.status(201).json({
//       status: 'success',
//       data: employee
//     });
  
//   });

// const updateEmployee = asyncHandler(async (req, res, next) => {

//     const { id } = req.params;
  
//     const employee = await Employee.findById(id);
  
//     if (!employee) {
//       return next(new appError("Employee not found", 404));
//     }
  
//     // 🔵 Update Employee fields
//     const employeeFields = {
//       firstName: req.body.firstName,
//       lastName: req.body.lastName,
//       phone: req.body.phone,
//       department: req.body.department,
//       position: req.body.position,
//       salary: req.body.salary,
//       bio: req.body.bio,
//       allowances: req.body.allowances,
//       deductions: req.body.deductions
//     };
  
//     const updatedEmployee = await Employee.findByIdAndUpdate(
//       id,
//       employeeFields,
//       { new: true, runValidators: true }
//     );
  
//     // 🔴 Update User (if needed)
//     const userFields = {};
  
//     if (req.body.email) userFields.email = req.body.email;
//     if (req.body.role) userFields.role = req.body.role;
  
//     if (Object.keys(userFields).length > 0) {
//       await User.findByIdAndUpdate(
//         employee.user,
//         userFields,
//         { new: true, runValidators: true }
//       );
//     }
  
//     res.status(200).json({
//       status: "success",
//       data: updatedEmployee
//     });
  
//   });


// //   delete employee

// const deleteEmployee=asyncHandler(async(req,res,next)=>{
//     const employeeId=req.params.id;
//     const employee = await Employee.findByIdAndDelete(employeeId);
//     return res.status(200).json({success:'success',result:'employee deleted'})

// })


// module.exports={
//     getEmployee,
//     createEmployee,
//     updateEmployee,
//     deleteEmployee,
// }