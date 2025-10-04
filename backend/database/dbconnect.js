import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const databaseConnect = ()=>{
    mongoose.connect(process.env.MONGO_URI).then(()=>{
        console.log("MongoDB connected successfully");
    }).catch((error)=>{
        console.log(error);
    })
};

export default databaseConnect;