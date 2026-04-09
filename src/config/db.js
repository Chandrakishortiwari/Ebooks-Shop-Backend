import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(
      'mongodb+srv://chandrakishoret197:chandra123@cluster0.e0touru.mongodb.net/?appName=Cluster0',
    );
    console.log("MongoDB Atlas connected successfully!");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
};

export default connectDB;