import { useEffect, useMemo, useState } from "react";
import { fetchMonthlyLogs } from "../services/calendar.service";
import { buildCalendarMap } from "../utils/calendarUtils";

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const CalendarView = ({ onSelectDate, targetCalories = 2000 }) => {
  const today = new Date();

  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth() + 1); // 1-based
  const [calendarMap, setCalendarMap] = useState({});

  /* -------------------- data loading -------------------- */
  useEffect(() => {
    const loadCalendar = async () => {
      const auth = JSON.parse(localStorage.getItem("auth"));

      if (auth?.token) {
        const logs = await fetchMonthlyLogs(year, month);
        setCalendarMap(buildCalendarMap(logs));
      } else {
        const map = {};
        Object.keys(localStorage)
          .filter((k) => k.startsWith("meals-"))
          .forEach((key) => {
            const date = key.replace("meals-", "");
            map[date] = JSON.parse(localStorage.getItem(key));
          });
        setCalendarMap(map);
      }
    };

    loadCalendar();
  }, [year, month]);

  /* -------------------- helpers -------------------- */
  const getCalorieColor = (calories) => {
    if (!calories) return "#f3f4f6";

    const ratio = calories / targetCalories;

    if (ratio < 0.5) return "#dcfce7";
    if (ratio < 0.8) return "#86efac";
    if (ratio <= 1.1) return "#4ade80";
    if (ratio <= 1.3) return "#facc15";
    return "#f87171";
  };

  /* -------------------- calendar grid -------------------- */
  const calendarCells = useMemo(() => {
    const firstDayOfMonth = new Date(year, month - 1, 1);
    const startDay = firstDayOfMonth.getDay();
    const daysInMonth = new Date(year, month, 0).getDate();

    const cells = [];

    // padding
    for (let i = 0; i < startDay; i++) {
      cells.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dateKey = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      cells.push({ day, dateKey });
    }

    return cells;
  }, [year, month]);

  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(today.getDate()).padStart(2, "0")}`;

  /* -------------------- month navigation -------------------- */
  const goPrevMonth = () => {
    if (month === 1) {
      setMonth(12);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (month === 12) {
      setMonth(1);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  };

  /* -------------------- render -------------------- */
  return (
    <div>
      {/* Header */}
      <div className="calendar-header">
        <button onClick={goPrevMonth}>←</button>
        <h3>
          {new Date(year, month - 1).toLocaleString("default", {
            month: "long",
            year: "numeric",
          })}
        </h3>
        <button onClick={goNextMonth}>→</button>
      </div>

      {/* Week header */}
      <div className="calendar-week-header">
        {WEEK_DAYS.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="calendar-grid">
        {calendarCells.map((cell, idx) => {
          if (!cell) {
            return <div key={idx} className="calendar-cell empty" />;
          }

          const { day, dateKey } = cell;
          const log = calendarMap[dateKey];
          const calories = log?.calories || 0;
          const isGymDay = log?.isGymDay;
          const bgColor = getCalorieColor(calories);
          const isToday = dateKey === todayKey;

          return (
            <div
              key={dateKey}
              className={`calendar-cell ${isToday ? "today" : ""}`}
              style={{ backgroundColor: bgColor }}
              onClick={() => onSelectDate(new Date(year, month - 1, day))}
            >
              <span className="calendar-day">{day}</span>

              {isGymDay !== undefined && (
                <span
                  className={`gym-dot ${isGymDay ? "gym" : "rest"}`}
                  title={isGymDay ? "Gym Day" : "Rest Day"}
                />
              )}

              {calories > 0 && (
                <span className="calendar-calories">{calories} kcal</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="calendar-legend">
        <span><i className="box low" /> Low</span>
        <span><i className="box ok" /> Good</span>
        <span><i className="box over" /> Over</span>
        <span><i className="dot gym" /> Gym</span>
        <span><i className="dot rest" /> Rest</span>
      </div>
    </div>
  );
};

export default CalendarView;
