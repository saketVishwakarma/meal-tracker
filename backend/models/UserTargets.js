// models/UserTargets.js
import mongoose from "mongoose";

const userTargetsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number,
    fiber: Number
  },
  { timestamps: true }
);

export default mongoose.model("UserTargets", userTargetsSchema);
