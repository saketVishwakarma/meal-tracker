import mongoose from "mongoose";
import dotenv from "dotenv";
import Meal from "../models/Meal.js";
import { baseMeals } from "./baseMeals.js";

dotenv.config();

const seedBaseMeals = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    // Remove existing base meals (safe)
    await Meal.deleteMany({ isBaseMeal: true });

    // Insert fresh base meals
    await Meal.insertMany(
      baseMeals.map(meal => ({
        ...meal,
        userId: null
      }))
    );

    console.log("Base meals seeded successfully");
    process.exit();
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seedBaseMeals();
