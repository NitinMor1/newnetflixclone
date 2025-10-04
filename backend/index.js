import express from 'express';
import dotenv from 'dotenv';
import databaseConnect from './database/dbconnect.js';
import cookieParser from 'cookie-parser';
import userRoutes from './routes/userRoutes.js';
databaseConnect();
import cors from 'cors';
dotenv.config({
    path:".env"
});

const app=express();
const corsOptions ={
    origin: 'http://localhost:5173'
    ,credentials:true,
}
app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());


app.use('/api/user',userRoutes);
app.listen(process.env.PORT,()=>{
    console.log("Server is running on port", process.env.PORT);
})