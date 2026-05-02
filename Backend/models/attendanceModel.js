const mongoose=require("mongoose");

const attendanceSchema =new mongoose.Schema({
    employee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true,
      },
      date: {
        type: Date,
        required: true,
      },
      checkIn: {
        type: Date,
        default:null,
      },
      checkOut: {
        type: Date,
        default:null,
      },
    
      workingHours: {
        type: Number, // بالساعات
      },
      status: {
        type: String,
        enum: ["Present", "Absent", "Late"],
        default: "Present",
      },
      attendanceType: {
        type: String,
        enum: ['Full Day', 'Half Day', 'Short Day' ,'Three Quartor'],
        default: 'Full Day',
      }

},{timestamps:true})
attendanceSchema.index({ employee: 1, date: 1 }, { unique: true })

module.exports=mongoose.model("Attendance",attendanceSchema)