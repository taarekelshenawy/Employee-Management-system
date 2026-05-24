const asyncHandler = require("express-async-handler");
const appError = require("../utils/appError");
const User = require("../models/userModel");
const bcrypt = require("bcryptjs");

// GET /api/profile
const getProfile = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user._id).select("-password");

  if (!user) {
    return next(new appError("User not found", 404, "Fail"));
  }

  res.status(200).json({
    success: true,
    data: user,
  });
});

// PUT /api/profile
const updateProfile = asyncHandler(async (req, res, next) => {
  const { email, firstName, position, bio } = req.body;
  const updatedFields = {};

  // 🔹 email check
  if (email) {
    const existingUser = await User.findOne({
      email,
      _id: { $ne: req.user._id }
    });

    if (existingUser) {
      return next(new appError("Email already in use", 400, "Fail"));
    }

    updatedFields.email = email;
  }

  // 🔹 باقي الحقول
  if (firstName) updatedFields.firstName = firstName;
  if (bio) updatedFields.bio = bio;
  if (position) updatedFields.position = position;

  const user = await User.findByIdAndUpdate(
    req.user._id,
    updatedFields,
    {
      new: true,
      runValidators: true,
    }
  ).select("-password");

  if (!user) {
    return next(new appError("User not found", 404, "Fail"));
  }

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    data: user,
  });
});

module.exports = { getProfile, updateProfile };
