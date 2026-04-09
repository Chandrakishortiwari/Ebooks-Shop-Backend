import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/Ebookshop');
    console.log("MongoDB connected successfully!");
  } catch (err) {
    console.error(err);
  }
};

export default connectDB;