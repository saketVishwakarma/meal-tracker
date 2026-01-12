import api from "./api";

export const fetchDailyLog = async (date) => {
  const res = await api.get(`/daily-log/${date}`);
  return res.data;
};

export const saveDailyLog = async (date, meals) => {
  const res = await api.put(`/daily-log/${date}`, { meals });
  return res.data;
};
