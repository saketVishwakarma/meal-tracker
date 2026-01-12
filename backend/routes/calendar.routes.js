import express from "express";
import { getMonthlyLogs } from "../controllers/calendar.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/:month", requireAuth, getMonthlyLogs);

export default router;
