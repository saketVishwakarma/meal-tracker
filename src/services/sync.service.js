import axios from "./api";
import { getLocalDailyLogs } from "../utils/localLogs";

export const syncLocalToServer = async () => {
  const logs = getLocalDailyLogs();
  await Promise.all(
    logs.map(log =>
      axios.put(`/daily-log/${log.date}`, { meals: log.meals })
    )
  );
};
