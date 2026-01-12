import api from "./api";

export const fetchMeals = async () => {
  const res = await api.get("/meals");
  return res.data;
};

export const createMeal = async (meal) => {
  const res = await api.post("/meals", meal);
  return res.data;
};

export const updateMeal = async (id, meal) => {
  const res = await api.put(`/meals/${id}`, meal);
  return res.data;
};

export const deleteMeal = async (id) => {
  await api.delete(`/meals/${id}`);
};
