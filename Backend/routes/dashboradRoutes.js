const express = require("express");
const router = express.Router();
const {protect,allowedTo} = require('../controllers/authController')

const {
    getDashboardStats 
} = require("../controllers/dashboardController");


// الموظف

router.get("/",protect,getDashboardStats)



module.exports = router;