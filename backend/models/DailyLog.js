// models/DailyLog.js
import mongoose from "mongoose";
import { loggedMealSchema } from "./subschemas/LoggedMeal.js";

const dailyLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    date: {
      type: String, // YYYY-MM-DD
      required: true
    },

    meals: {
      breakfast: [loggedMealSchema],
      lunch: [loggedMealSchema],
      preworkout: [loggedMealSchema],
      dinner: [loggedMealSchema]
    }
  },
  { timestamps: true }
);

// One log per user per day
dailyLogSchema.index({ userId: 1, date: 1 }, { unique: true });

export default mongoose.model("DailyLog", dailyLogSchema);
