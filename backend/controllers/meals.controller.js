import Meal from "../models/Meal.js";

/**
 * GET all meals (base + user custom)
 */
export const getMeals = async (req, res) => {
  try {
    const meals = await Meal.find({
      $or: [
        { isBaseMeal: true },
        { userId: req.user.id }
      ]
    }).sort({ name: 1 });

    res.json(meals);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch meals" });
  }
};

/**
 * CREATE custom meal
 */
export const createMeal = async (req, res) => {
  try {
    const meal = await Meal.create({
      ...req.body,
      userId: req.user.id,
      isBaseMeal: false
    });

    res.status(201).json(meal);
  } catch (err) {
    res.status(400).json({ message: "Failed to create meal" });
  }
};

/**
 * UPDATE custom meal
 */
export const updateMeal = async (req, res) => {
  try {
    const meal = await Meal.findById(req.params.id);

    if (!meal) {
      return res.status(404).json({ message: "Meal not found" });
    }

    // ❌ Block base meals
    if (meal.isBaseMeal) {
      return res.status(403).json({ message: "Base meals cannot be edited" });
    }

    // ❌ Block other users' meals
    if (meal.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    Object.assign(meal, req.body);
    await meal.save();

    res.json(meal);
  } catch (err) {
    res.status(400).json({ message: "Failed to update meal" });
  }
};

/**
 * DELETE custom meal
 */
export const deleteMeal = async (req, res) => {
  try {
    const meal = await Meal.findById(req.params.id);

    if (!meal) {
      return res.status(404).json({ message: "Meal not found" });
    }

    if (meal.isBaseMeal) {
      return res.status(403).json({ message: "Base meals cannot be deleted" });
    }

    if (meal.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await meal.deleteOne();
    res.json({ message: "Meal deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete meal" });
  }
};
