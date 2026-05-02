const express = require("express");
const router = express.Router();

const {
  checkIn,
  checkOut,
  getAllAttendance
} = require("../controllers/attendanceController");


// الموظف
router.post("/check-in", checkIn);
router.post("/check-out", checkOut);
router.post("/attendance",getAllAttendance);


module.exports = router;