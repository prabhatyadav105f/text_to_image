import mongoose, { mongo } from "mongoose";
const transcationSchema=new mongoose.Schema({
 userId:{type:String,required:true},
 plan:{type:String,required:true},
 amount:{type:Number,required:true},
 credits:{type:Number,required:true},
 payment:{type:Boolean,required:true,default:false},
 date:{type:Number}
  

})
const transcationModel=mongoose.model("transcation",transcationSchema)
export default transcationModel;