const express = require("express");
const router = express.Router();
const { protect } = require("../controllers/authController");
const {
  Leave,
  getLeaves,
  updateLeaveStatus
} = require("../controllers/LeaveApplicationController");

router.route("/")
  .post(protect, Leave)
  .get(protect, getLeaves);

router.patch("/:id/status", protect, updateLeaveStatus);

module.exports = router;
