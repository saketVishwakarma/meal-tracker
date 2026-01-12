// config/db.js
import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed", err);
    process.exit(1);
  }
};
//MONGO_URI=mongodb://localhost:27017/nutrition-tracker
//MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/nutrition-tracker
