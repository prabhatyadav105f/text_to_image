import mongoose from "mongoose";
const connectdb=async()=>{
     
    mongoose.connection.on('connected',()=>{
        console.log("database connected")
    })


    await mongoose.connect(`${process.env.mongo_url}/imagify`)

}
export default connectdb;