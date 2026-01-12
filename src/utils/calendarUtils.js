export const buildCalendarMap = (logs) => {
  const map = {};
  logs.forEach(log => {
    map[log.date] = log.meals;
  });
  return map;
};
