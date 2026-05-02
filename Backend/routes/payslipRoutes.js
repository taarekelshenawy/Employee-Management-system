const express = require("express");
const router = express.Router();

const { protect, allowedTo } = require("../controllers/authController");
const {
  createSlip,
  getPayslip,
  getPayslipById
} = require("../controllers/payslipController");

router.route("/")
  .post(protect, allowedTo("admin"), createSlip)
  .get(protect, getPayslip);

router.get("/:id", protect, getPayslipById);

module.exports = router;
