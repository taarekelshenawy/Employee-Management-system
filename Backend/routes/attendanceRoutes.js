const express = require("express");
const router = express.Router();
const {protect} = require('../controllers/authController')

const {
  checkIn,
  checkOut,
  getAllAttendance
} = require("../controllers/attendanceController");


// الموظف
router.post("/check-in",protect,checkIn);
router.post("/check-out", protect,checkOut);
router.get("/attendance",protect,getAllAttendance);


module.exports = router;