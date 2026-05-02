const express = require("express");
const router = express.Router();
const {protect,allowedTo}=require("../controllers/authController")
const {getEmployees,createEmployee,updateEmployee,deleteEmployee} = require("../controllers/employeeController");


router.route("/")
.get(protect,allowedTo("admin"),getEmployees)
.post(protect,allowedTo("admin"),createEmployee)



router.route("/:id")
.patch(protect,allowedTo("admin"),updateEmployee)
.delete(protect,allowedTo("admin"),deleteEmployee)

module.exports= router;