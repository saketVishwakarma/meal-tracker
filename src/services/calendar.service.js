import api from "./api";

export const fetchMonthlyLogs = async (year, month) => {
  const monthStr = `${year}-${String(month).padStart(2, "0")}`;
  const res = await api.get(`/calendar/${monthStr}`);
  return res.data;
};
