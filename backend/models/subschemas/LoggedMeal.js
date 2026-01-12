// models/subschemas/LoggedMeal.js
import mongoose from "mongoose";

export const loggedMealSchema = new mongoose.Schema(
  {
    mealId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Meal",
      required: true
    },
    grams: {
      type: Number,
      required: true
    }
  },
  { _id: false }
);
