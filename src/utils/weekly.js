import { TARGETS, GYM_DAYS } from "../data/targets";

/* =========================
   Get Monday → Sunday dates
========================= */
export const getWeekDates = () => {
  const today = new Date();
  const day = today.getDay(); // 0 = Sun, 6 = Sat

  const monday = new Date(today);
  monday.setDate(today.getDate() - ((day + 6) % 7));

  return Array.from({ length: 7 }).map((_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
};

/* =========================
   LocalStorage key helper
========================= */
export const getDayKey = (date) => {
  return `meals-${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
};

/* =========================
   Day type (gym / rest)
========================= */
export const getDayType = (date) => {
  return GYM_DAYS.includes(date.getDay()) ? "gym" : "rest";
};

/* =========================
   Targets for date
========================= */
export const getTargetsForDate = (date) => {
  return getDayType(date) === "gym"
    ? TARGETS.gym
    : TARGETS.rest;
};

/* =========================
   Calculate totals (SAFE)
========================= */
export const calculateTotals = (dayMeals) => {
  if (!dayMeals || typeof dayMeals !== "object") return null;

  return Object.values(dayMeals)
    .flat()
    .filter(
      (meal) =>
        meal &&
        typeof meal.weight === "number" &&
        meal.macrosPer100g &&
        typeof meal.macrosPer100g.calories === "number"
    )
    .reduce(
      (acc, meal) => {
        const factor = meal.weight / 100;

        acc.calories += meal.macrosPer100g.calories * factor;
        acc.protein += meal.macrosPer100g.protein * factor;
        acc.carbs += meal.macrosPer100g.carbs * factor;
        acc.fat += meal.macrosPer100g.fat * factor;
        acc.fiber += meal.macrosPer100g.fiber * factor;


        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
    );
};
