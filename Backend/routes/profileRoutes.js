const express = require("express");
const router = express.Router();
const { protect } = require("../controllers/authController");
const { getProfile, updateProfile } = require("../controllers/profileController");

router.get("/", protect, getProfile);
router.put("/", protect, updateProfile);

module.exports = router;
