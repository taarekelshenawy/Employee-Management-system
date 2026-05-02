const mongoose =require("mongoose");

const userSchema = new mongoose.Schema({
  email:{
    type:String,
    unique:true,
    required:[true,'email is required']
  },
  password:{
    type:String,
    required:[true,'password is required'],
    minlength:[6,'password is too short']
  },
  role:{
    type:String,
    enum:['employee','admin'],
    default:'employee'
  },
  passwordChangedAt: Date 

},{timestamps:true})


module.exports=mongoose.model("User",userSchema)