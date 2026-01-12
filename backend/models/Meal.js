import mongoose from "mongoose";

const mealSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    mealType: {
      type: String,
      enum: ["breakfast", "lunch", "preworkout", "dinner"],
      required: true
    },

    caloriesPer100g: Number,
    proteinPer100g: Number,
    carbsPer100g: Number,
    fatPer100g: Number,
    fiberPer100g: Number,

    defaultWeight: { type: Number, default: 100 },
    cookingTips: String,

    isBaseMeal: { type: Boolean, default: false },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

export default mongoose.model("Meal", mealSchema);
