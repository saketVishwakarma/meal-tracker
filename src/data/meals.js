export const MEALS = {
  breakfast: [
    {
      id: "oats",
      name: "Oats",
      unit: "g",
      defaultWeight: 50,
      macrosPer100g: {
        calories: 389,
        protein: 16.9,
        carbs: 66.3,
        fat: 6.9,
        fiber: 10.6
      },
      tips: "Cook oats with water or milk on low flame."
    }
  ],

  lunch: [
    {
      id: "paneer",
      name: "Paneer",
      unit: "g",
      defaultWeight: 120,
      macrosPer100g: {
        calories: 265,
        protein: 18,
        carbs: 6,
        fat: 20,
        fiber: 0
      },
      tips: "Shallow cook paneer on non-stick pan."
    }
  ],

  dinner: [
    {
      id: "mixed_veg",
      name: "Mixed Vegetables",
      unit: "g",
      defaultWeight: 200,
      macrosPer100g: {
        calories: 35,
        protein: 2,
        carbs: 7,
        fat: 0.3,
        fiber: 3
      },
      tips: "Steam vegetables lightly, avoid overcooking."
    }
  ],

  preworkout: []
};
