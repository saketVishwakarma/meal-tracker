import { useEffect, useMemo, useState } from "react";
import { TARGETS, GYM_DAYS } from "../data/targets";

const formatDate = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;

const getWeekDates = (baseDate) => {
  const start = new Date(baseDate);
  start.setDate(start.getDate() - start.getDay()); // Sunday start

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return formatDate(d);
  });
};

const getCalorieColor = (calories, target) => {
  if (!calories) return "#f3f4f6";
  const ratio = calories / target;

  if (ratio < 0.8) return "#86efac";
  if (ratio <= 1.1) return "#4ade80";
  if (ratio <= 1.3) return "#facc15";
  return "#f87171";
};

export default function WeeklyDashboard() {
  const [baseDate, setBaseDate] = useState(new Date());
  const [logs, setLogs] = useState({});

  /* ---------------- Load logs (offline-first) ---------------- */
  useEffect(() => {
    const map = {};
    Object.keys(localStorage)
      .filter((k) => k.startsWith("meals-"))
      .forEach((key) => {
        const date = key.replace("meals-", "");
        map[date] = JSON.parse(localStorage.getItem(key));
      });
    setLogs(map);
  }, []);

  const weekDates = useMemo(() => getWeekDates(baseDate), [baseDate]);

  /* ---------------- Weekly summary ---------------- */
  const summary = useMemo(() => {
    const acc = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      daysLogged: 0,
      gymDays: 0,
    };

    weekDates.forEach((date) => {
      const log = logs[date];
      if (!log) return;

      const day = new Date(date).getDay();
      const isGymDay = GYM_DAYS.includes(day);

      acc.daysLogged += 1;
      acc.calories += log.calories || 0;
      acc.protein += log.protein || 0;
      acc.carbs += log.carbs || 0;
      acc.fat += log.fat || 0;
      if (isGymDay) acc.gymDays += 1;
    });

    return acc;
  }, [weekDates, logs]);

  /* ---------------- Weekly score ---------------- */
  const weeklyScore = useMemo(() => {
    let calorieHits = 0;
    let proteinHits = 0;
    let loggedDays = 0;
    let plannedGymDays = 0;
    let gymLoggedDays = 0;

    weekDates.forEach((date) => {
      const log = logs[date];
      const day = new Date(date).getDay();
      const isGymDay = GYM_DAYS.includes(day);
      const target = isGymDay ? TARGETS.gym : TARGETS.rest;

      if (isGymDay) plannedGymDays += 1;

      if (!log) return;

      loggedDays += 1;

      if (isGymDay) gymLoggedDays += 1;

      if (log.calories) {
        const ratio = log.calories / target.calories;
        if (ratio >= 0.8 && ratio <= 1.1) calorieHits += 1;
        else if (ratio >= 0.7 && ratio <= 1.2) calorieHits += 0.5;
      }

      if (log.protein >= target.protein) proteinHits += 1;
    });

    const calorieScore = (calorieHits / 7) * 40;
    const proteinScore = (proteinHits / 7) * 30;
    const loggingScore = (loggedDays / 7) * 20;
    const gymScore =
      plannedGymDays > 0 ? (gymLoggedDays / plannedGymDays) * 10 : 10;

    return Math.round(
      Math.min(100, calorieScore + proteinScore + loggingScore + gymScore)
    );
  }, [weekDates, logs]);

  /* ---------------- Insights ---------------- */
  const insights = [];

  if (summary.daysLogged < 5)
    insights.push("⚠️ Low logging consistency this week");

  if (summary.gymDays >= 4)
    insights.push("✅ Strong gym consistency");

  const avgProtein = summary.protein / (summary.daysLogged || 1);
  if (avgProtein < TARGETS.gym.protein)
    insights.push("⚠️ Protein intake below target");

  /* ---------------- Render ---------------- */
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={() => setBaseDate(d => new Date(d.setDate(d.getDate() - 7)))}>←</button>
        <h3>Weekly Dashboard</h3>
        <button onClick={() => setBaseDate(d => new Date(d.setDate(d.getDate() + 7)))}>→</button>
      </div>

      {/* Weekly Score */}
      <div
        style={{
          padding: 16,
          borderRadius: 12,
          background: "#f8fafc",
          border: "1px solid #e5e7eb",
          textAlign: "center",
        }}
      >
        <h2 style={{ margin: 0 }}>{weeklyScore} / 100</h2>
        <small style={{ color: "#6b7280" }}>Weekly Score</small>
      </div>

      {/* Heatmap */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6 }}>
        {weekDates.map((date) => {
          const log = logs[date];
          const day = new Date(date).getDay();
          const target = GYM_DAYS.includes(day)
            ? TARGETS.gym.calories
            : TARGETS.rest.calories;

          return (
            <div
              key={date}
              title={`${date} • ${log?.calories || "No log"} kcal`}
              style={{
                height: 36,
                borderRadius: 6,
                background: getCalorieColor(log?.calories, target),
              }}
            />
          );
        })}
      </div>

      {/* Trend Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
        <div>Avg Calories: {Math.round(summary.calories / (summary.daysLogged || 1))}</div>
        <div>Avg Protein: {Math.round(summary.protein / (summary.daysLogged || 1))}g</div>
        <div>Gym Days: {summary.gymDays}</div>
        <div>Consistency: {Math.round((summary.daysLogged / 7) * 100)}%</div>
      </div>

      {/* Insights */}
      <div>
        <h4>Insights</h4>
        {insights.length ? (
          insights.map((i, idx) => <div key={idx}>{i}</div>)
        ) : (
          <div>✅ Great week overall</div>
        )}
      </div>
    </div>
  );
}
