require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');




function dbConnect(){
    // Connect to MongoDB
    mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Connection error:', err));

}

module.exports=dbConnect;




