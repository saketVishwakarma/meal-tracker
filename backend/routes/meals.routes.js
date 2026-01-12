import express from "express";
import {
  getMeals,
  createMeal,
  updateMeal,
  deleteMeal
} from "../controllers/meals.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", requireAuth, getMeals);
router.post("/", requireAuth, createMeal);
router.put("/:id", requireAuth, updateMeal);
router.delete("/:id", requireAuth, deleteMeal);

export default router;
