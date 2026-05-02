const mongoose =require("mongoose");
const DEPARTMENTS=require('../utils/Department')

const employeeSchema = new mongoose.Schema({
  firstName:{
    type:String,
    required:[true,'first name is required'],
    trim:true
  },
  lastName:{
    type:String,
    required:[true,'last name is required'],
    trim:true
  },
  email:{
    type:String,
    required:[true,'email is required'],
    unique:true,
    trim:true,
    lowercase:true
  },
  phone:{
    type:String,
    required:[true,'phone is required'],
    trim:true
  },
  department:{
    type:String,
    required:[true,'department is required'],
    enum:DEPARTMENTS,
    trim:true
  },
  position:{
    type:String,
    required:[true,'position is required'],
    trim:true
  },
  salary:{
    type:Number,
    required:[true,'salary is required'],
    min:[0,'salary cannot be negative']
  },
  dateOfJoining:{
    type:Date,
    required:[true,'date of joining is required']
  },
  status:{
    type:String,
    enum:['active','inactive','on_leave'],
    default:'active'
  },
  bio:{
    type:String,
   default:''
  },
  isDeleted:{type:Boolean,default:false},
  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'User'
  },
 allowances:{
    type:Number,
    default:0
  },
  deductions:{
    type:Number,
    default:0
  },
},{timestamps:true})

module.exports=mongoose.model("Employee",employeeSchema)
