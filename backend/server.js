import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import calendarRoutes from "./routes/calendar.routes.js";
import authRoutes from "./routes/auth.routes.js";
import mealsRoutes from "./routes/meals.routes.js";
import dailyLogRoutes from "./routes/dailyLog.routes.js";
import cors from "cors";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/meals", mealsRoutes);
app.use("/api/daily-log", dailyLogRoutes);
app.use("/api/calendar", calendarRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

