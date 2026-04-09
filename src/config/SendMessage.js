import nodemailer from "nodemailer";
import dotenv from 'dotenv';
dotenv.config();
 
// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});


export const sendOtpEmail = async (userEmail, otp) => {
  try {
    const info = await transporter.sendMail({
      from: `"Eshoop Team" <${process.env.SMTP_USER}>`,
      to: userEmail,
      subject: "Your OTP Code",
      text: `Hello! Your OTP is ${otp}`,
    });

    console.log("Email sent:", info.messageId);
  } catch (error) {
    console.error("Error:", error);
  }
};
