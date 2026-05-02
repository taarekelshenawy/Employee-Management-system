const express = require("express");
const router = express.Router();
const {Login,changePassword,allowedTo,protect,signup} = require("../controllers/authController");


router.post("/signUp",signup)



router.post("/login",Login)


router.post("/changePassword",changePassword)


module.exports= router;