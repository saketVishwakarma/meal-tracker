export const getLocalDailyLogs = () => {
  return Object.keys(localStorage)
    .filter(key => key.startsWith("meals-"))
    .map(key => ({
      date: key.replace("meals-", ""),
      meals: JSON.parse(localStorage.getItem(key)).meals
    }));
};
