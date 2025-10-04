import { User } from "../model/userModel.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
const Register = async (req,res)=>{
    const {fullname,email,password}=req.body;
    if(!fullname || !email || !password){
        return res.status(400).json({message:"Please fill all the required fields"});
    }
    try{
         const user = await User.findOne({email});
         if(user){
            return res.status(400).json({message:"User already exists"});
         }
         const hashpassword = await bcrypt.hash(password,16);
         const newUser = await User.create({
            fullname,
            email,
            password:hashpassword
         });

        return res.status(201).json({
            message:"User registered successfully",
            newUser
        });


    }catch(err){
        
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
}

const login = async (req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({message:"Please fill all the required fields"});
    }
    try{
        let user = await User.findOne({email});
    if(!user){
        return res.status(400).json({message:"User does no exist"});

    }
    let isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(400).json({message:"Invalid Password"});
    }
    let token = await jwt.sign( { id: user._id, email: user.email },"nrinsdvwibvejwigbee",{expiresIn:"1d"});

    return res.status(200).cookie("token",token,{httpOnly:true}).json({
        message:"Login successfully",
        status:true,user
    });
    }catch(error){
        return res.status(500).json({
            message:"Internal server Error",
            status:false
        });
    }
}

const logout = async (req,res)=>{
    return res.status(200).cookie("token","",{expiresIn: new Date(Date.now()),httpOnly:true}).json({
        message:"Logout successfully",
        status:true
    });
}

export { Register, login, logout };