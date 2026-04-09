import bcrypt from "bcryptjs";
import Users from '../Models/User.js';
import Storeotp from '../Models/Otp.js';
import jwt from 'jsonwebtoken';
import { sendOtpEmail } from "../config/SendMessage.js";

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET_TOKEN,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

export const register = async (req, res)=>{
    try{
     const {name,email,number,role,password}= req.body;

     if(!name || !email || !number){
         return res.status(400).json({
      success: false,
      msg: "name,email or number are required",
      });
     }
   
    const isEamil = await Users.findOne({email})
     if(isEamil){
      return res.status(200).json({
      success: false,
      msg: "email is allready exixet please singup a nanother email",
      });
     }

      
      const hashedPassword = await bcrypt.hash(password, 10);

     const registe = await new Users({
      name,email,number,role:role || "user",password:hashedPassword,
     });
     const  response = await registe.save();
   const token=  generateToken({
      id:response.id,
      email,
      role
     })
     console.log(token);
     
     return res.status(200).json({
      success: true,
      msg: "Registered successfully!",
      data: response,
      });

    }catch (error) {
    console.error("Registration Error:", error);
    return res.status(400).json({
      success: false,
      msg: error.message || "Something went wrong",
    });
  }
 }

 export const login = async(req,res)=>{
  try{
  const {email,password}= req.body;
   if(!email || !password){
         return res.status(400).json({
      success: false,
      msg: "email or password are required",
      });
     }

   const validate = await Users.findOne({email});
    if(!validate){
         return res.status(404).json({
      success: false,
      msg: "email not Found",
      });
     }

   const isvalidpasswod = await bcrypt.compare(password, validate.password);
   if(!isvalidpasswod){
     return res.status(401).json({
      success: false,
      msg: "Worng password"
      });
    }
 
    const token=  generateToken({
      id:validate.id,
      email:validate.email,
      role:validate.role
     })

     return res.status(200).json({
      success: true,
      msg: "Login successfully!",
      data: validate,
      token:token
      });

  }catch (error) {
    console.error("Registration Error:", error);
    return res.status(400).json({
      success: false,
      msg: error.message || "Something went wrong",
    });
  }
 }

 export const forgatepassword = async (req,res)=>{
   try{
    const {email}= req.body;
    if(!email){
      return res.status(400).json({
      success: false,
      msg: "email is required",
      });
    }

    const isEmail = await Users.findOne({email})
    if(isEmail){
     const isotp = await Storeotp.findOneAndDelete({email});
      const otp = Math.floor(100000 + Math.random() * 900000);
      const SaveOtpDb = await new Storeotp({
        email,otp
      });
      const response = await SaveOtpDb.save();
       await sendOtpEmail(email, otp);
      return res.status(200).json({
      success: true,
      msg: "Otp send by Email successfully!",
      data: response,
    //   token:token
      });
    }else{
      return res.status(400).json({
      success: false,
      msg: "InVaild Email",
      });
    }
   }catch (error) {
    console.error("Registration Error:", error);
    return res.status(400).json({
      success: false,
      msg: error.message || "Something went wrong",
    });
  }
 }

 export const verifyotp = async (req,res)=>{
   try{
    const {email,otp} = req.body;
     if(!email || !otp){
         return res.status(400).json({
      success: false,
      msg: "Otp are required",
      });
     }
     const VerifyedOtd = await Storeotp.findOne({email});
     console.log(VerifyedOtd.otp);
     console.log(otp);
     
     
     if(VerifyedOtd.otp === otp){
      return res.status(200).json({
      success: true,
      msg: "Otp VeryFied!",
      });
     
     }

     return res.status(400).json({
      success: false,
      msg: "Otp inCorrect",
      });

   }catch (error) {
    console.error("Registration Error:", error);
    return res.status(400).json({
      success: false,
      msg: error.message || "Something went wrong",
    });
  }
 }

 export const changepassword = async (req,res)=>{
  try{

    const {email,newpassword}= req.body;
     if(!email || !newpassword){
         return res.status(400).json({
      success: false,
      msg: "password  are required",
      });
     }

     const findUser = await Users.findOne({email});
     const hashedPassword = await bcrypt.hash(newpassword, 10);
     findUser.password  = hashedPassword;
     await findUser.save();
     return res.status(200).json({
      success: true,
      msg: "Password update successfully",
    });
     

  }catch (error) {
    console.error("Registration Error:", error);
    return res.status(400).json({
      success: false,
      msg: error.message || "Something went wrong",
    });
  }
 }
