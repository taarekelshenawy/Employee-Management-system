const asyncHandler = require('express-async-handler');
const appError = require('../utils/appError');
const Employee = require("../models/employeeModel");
const bcrypt = require('bcryptjs');
const User = require('../models/userModel');
const jwt = require('jsonwebtoken');


const GenerateToken =(payload)=>{
    const token =jwt.sign({ userId:payload},process.env.JWT_SECRET_KEY,{expiresIn:'90d'});
    return token;
}

// Register 

const signup=asyncHandler(async(req,res,next)=>{
    const hashedPassword = await bcrypt.hash(req.body.password,12);

    const user = await User.create({
        email:req.body.email,
        password:hashedPassword,
        role:req.body.role
    })

    const token=GenerateToken(user._id)

    res.status(201).json({user:user,token:token})

})


// Login
// post/api/login

const Login =asyncHandler(async (req,res,next)=>{
    const user = await User.findOne({email:req.body.email});
    if(!user || !(await bcrypt.compare(req.body.password,user.password))){
        return next(new appError("invalid email or password",401,'Fail'))
    }
    const token=GenerateToken(user._id)
    res.status(200).json({user:user,token:token})

})

// change password
// post /api/auth/changepassword

const changePassword = asyncHandler(async (req, res, next) => {
    const userId = req.user._id;
  
    const { currentPassword, newPassword } = req.body;
  
    if (!currentPassword || !newPassword) {
      return next(new appError("Please provide current and new password", 400));
    }
  
    const user = await User.findById(userId).select("+password");
  
    const isMatch = await bcrypt.compare(currentPassword, user.password);
  
    if (!isMatch) {
      return next(new appError("Current password is wrong", 401));
    }
  
    const hashedPassword = await bcrypt.hash(newPassword, 12);
  
    user.password = hashedPassword;
    await user.save();
  
    res.status(200).json({
      success: true,
      message: "Password changed successfully"
    });
  });

// protect 
const protect=asyncHandler(async(req,res,next)=>{
    // 1(check if token exists)
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
        token = req.headers.authorization.split(' ')[1];
    }
    if(!token){
        return next(new appError("please you must login",401,'Fail'))
    }
    // 2(check is token verifed)
    const decoded=jwt.verify(token,process.env.JWT_SECRET_KEY);

    // 3(check is user exists with token)
    const currentuser = await User.findById(decoded.userId);
    if (!currentuser ) {
        return next(new appError("User no longer exists", 401));
    }
    // 4(check user not change password)
    if (currentuser.passwordChangedAt) {
   const passChangedTimestamp = parseInt(
      currentuser.passwordChangedAt.getTime() / 1000,
      10
   );

   if (passChangedTimestamp > decoded.iat) {
      return next(new ApiError("Password recently changed. Please login again", 401));
   }
}

req.user=currentuser;
console.log("the main user",req.user)

next()

})

// authroizaiton to admin,manager
const allowedTo=(...roles)=>
    asyncHandler(async(req,res,next)=>{
        if(!roles.includes(req.user.role)){
            return next(new appError("you cant access this route",403,'Fail'))
        }
        next();
  
})

  
  module.exports = {signup,Login,changePassword,protect,allowedTo};

