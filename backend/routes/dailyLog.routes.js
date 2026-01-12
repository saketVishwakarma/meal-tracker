import express from "express";
import {
  getDailyLog,
  upsertDailyLog,
  upsertMealEntry,
  deleteMealEntry
} from "../controllers/dailyLog.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/:date", requireAuth, getDailyLog);
router.put("/:date", requireAuth, upsertDailyLog);
router.patch("/:date/meal", requireAuth, upsertMealEntry);
router.delete("/:date/meal", requireAuth, deleteMealEntry);

export default router;
