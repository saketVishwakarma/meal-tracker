import { createContext, useContext, useEffect, useState } from "react";
import { fetchMeals } from "../services/meals.service";

const MealsContext = createContext(null);
const STORAGE_KEY = "meals-library-v2";

const EMPTY = {
  breakfast: [],
  lunch: [],
  preworkout: [],
  dinner: []
};

/* ---------- NORMALIZE + DEFENSIVE ---------- */
const normalizeMeal = (meal) => {
  const mealType =
    meal.mealType ||
    meal.type ||        // backward compatibility
    "lunch";            // safe default

  return {
    id: meal._id || meal.id,
    name: meal.name || "Unnamed meal",
    mealType,
    defaultWeight: meal.defaultWeight ?? 100,
    tips: meal.cookingTips || meal.tips || "",
    isCustom: !meal.isBaseMeal,
    macrosPer100g: {
      calories:
        meal.caloriesPer100g ??
        meal.macrosPer100g?.calories ??
        0,
      protein:
        meal.proteinPer100g ??
        meal.macrosPer100g?.protein ??
        0,
      carbs:
        meal.carbsPer100g ??
        meal.macrosPer100g?.carbs ??
        0,
      fat:
        meal.fatPer100g ??
        meal.macrosPer100g?.fat ??
        0,
      fiber:
        meal.fiberPer100g ??
        meal.macrosPer100g?.fiber ??
        0
    }
  };
};

export function MealsProvider({ children }) {
  const [mealsData, setMealsData] = useState(EMPTY);

  /* ---------- LOAD (LOCAL → BACKEND) ---------- */
  useEffect(() => {
    const loadMeals = async () => {
      // 1️⃣ Load from localStorage first (instant UX)
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          setMealsData(JSON.parse(saved));
        } catch {
          console.warn("Invalid local meals cache, resetting");
          localStorage.removeItem(STORAGE_KEY);
        }
      }

      // 2️⃣ Sync from backend if logged in
      const auth = JSON.parse(localStorage.getItem("auth"));
      if (!auth?.token) return;

      try {
        const meals = await fetchMeals();
        const grouped = {
          breakfast: [],
          lunch: [],
          preworkout: [],
          dinner: []
        };

        meals.forEach(rawMeal => {
          const meal = normalizeMeal(rawMeal);

          if (!grouped[meal.mealType]) {
            console.warn(
              "Invalid mealType detected, defaulting to lunch:",
              meal
            );
            grouped.lunch.push(meal);
          } else {
            grouped[meal.mealType].push(meal);
          }
        });

        setMealsData(grouped);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(grouped));
      } catch (err) {
        console.error("Meal sync failed", err);
      }
    };

    loadMeals();
  }, []);

  /* ---------- PERSIST LOCALLY ---------- */
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mealsData));
  }, [mealsData]);

  return (
    <MealsContext.Provider value={{ mealsData, setMealsData }}>
      {children}
    </MealsContext.Provider>
  );
}

export const useMeals = () => {
  const ctx = useContext(MealsContext);
  if (!ctx) {
    throw new Error("useMeals must be used inside MealsProvider");
  }
  return ctx;
};
