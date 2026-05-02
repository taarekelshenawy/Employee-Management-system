const express = require('express');
const app = express();
require('dotenv').config();
const cors = require("cors");
const dbConnect =require('./Config/database');
const globalError=require('./middleware/errormiddleware');
const employeeRouter =require("./routes/employeeRoutes");
const authRouter =require("./routes/authRoutes");
const profileRouter =require("./routes/profileRoutes");
const attendanceRouter =require("./routes/attendanceRoutes");
const leaveApplicationRouter = require("./routes/leaveApplicationRoutes");
const payslipRouter = require("./routes/payslipRoutes");


dbConnect()
app.use(cors());
app.use(express.json());








app.use("/api/employees",employeeRouter);
app.use("/api/auth",authRouter);
app.use("/api/profile",profileRouter);
app.use("/api/attendance",attendanceRouter);
app.use("/api/leaves", leaveApplicationRouter);
app.use("/api/payslips", payslipRouter);

















app.use(globalError)

const PORT = process.env.PORT|| 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));