import DailyLog from "../models/DailyLog.js";

/**
 * GET daily log for a date
 */
export const getDailyLog = async (req, res) => {
  const { date } = req.params;

  try {
    const log = await DailyLog.findOne({
      userId: req.user.id,
      date
    });

    res.json(
      log || {
        date,
        meals: {
          breakfast: [],
          lunch: [],
          preworkout: [],
          dinner: []
        }
      }
    );
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch daily log" });
  }
};

/**
 * PUT full daily log (replace day)
 */
export const upsertDailyLog = async (req, res) => {
  const { date } = req.params;

  try {
    const log = await DailyLog.findOneAndUpdate(
      { userId: req.user.id, date },
      {
        userId: req.user.id,
        date,
        meals: req.body.meals
      },
      { upsert: true, new: true }
    );

    res.json(log);
  } catch (err) {
    res.status(400).json({ message: "Failed to save daily log" });
  }
};

/**
 * PATCH single meal slot (add/update)
 */
export const upsertMealEntry = async (req, res) => {
  const { date } = req.params;
  const { mealType, meal } = req.body;
  // mealType: breakfast | lunch | preworkout | dinner
  // meal: { mealId, grams }

  try {
    const log = await DailyLog.findOneAndUpdate(
      { userId: req.user.id, date },
      {
        $set: {
          [`meals.${mealType}`]: meal
        }
      },
      { upsert: true, new: true }
    );

    res.json(log);
  } catch (err) {
    res.status(400).json({ message: "Failed to update meal entry" });
  }
};

/**
 * DELETE meal entry from slot
 */
export const deleteMealEntry = async (req, res) => {
  const { date } = req.params;
  const { mealType, mealId } = req.body;

  try {
    const log = await DailyLog.findOneAndUpdate(
      { userId: req.user.id, date },
      {
        $pull: {
          [`meals.${mealType}`]: { mealId }
        }
      },
      { new: true }
    );

    res.json(log);
  } catch (err) {
    res.status(400).json({ message: "Failed to delete meal entry" });
  }
};
