import DailyLog from "../models/DailyLog.js";

/**
 * GET logs for a month
 * /api/calendar/2026-01
 */
export const getMonthlyLogs = async (req, res) => {
  const { month } = req.params; // YYYY-MM
  const start = `${month}-01`;
  const end = `${month}-31`;

  const logs = await DailyLog.find({
    userId: req.user.id,
    date: { $gte: start, $lte: end }
  }).select("date meals");

  res.json(logs);
};
