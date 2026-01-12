import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { useMeals } from "../context/MealsContext";
import { TARGETS, GYM_DAYS } from "../data/targets";

import MealCard from "../components/MealCard";
import StickyMacroBar from "../components/StickyMacroBar";
import { fetchDailyLog, saveDailyLog } from "../services/dailyLog.service";

import {
  Container,
  Typography,
  Chip,
  Box,
  Grid,
  IconButton,
  Button
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

/* ---------- CONSTANTS ---------- */
const MEAL_ORDER = ["breakfast", "lunch", "preworkout", "dinner"];

const EMPTY_DAY = {
  breakfast: [],
  lunch: [],
  preworkout: [],
  dinner: []
};

/* ---------- HELPERS ---------- */
const toISODate = (date) => date.toISOString().split("T")[0];
const storageKeyForDate = (date) => `meals-${toISODate(date)}`;

/* ---------- PAGE ---------- */
export default function DailyTracker() {
  const { date } = useParams(); // YYYY-MM-DD
  const navigate = useNavigate();
  const { mealsData } = useMeals();

  const initialDate = date ? new Date(date) : new Date();
  const [selectedDate, setSelectedDate] = useState(initialDate);

  const isToday =
    toISODate(selectedDate) === toISODate(new Date());

  const isGymDay = GYM_DAYS.includes(selectedDate.getDay());
  const targets = isGymDay ? TARGETS.gym : TARGETS.rest;

  const [selectedMeals, setSelectedMeals] = useState(EMPTY_DAY);

  const [expandedMeals, setExpandedMeals] = useState({
    breakfast: true,
    lunch: false,
    preworkout: false,
    dinner: false
  });

  const saveTimeout = useRef(null);

  /* ---------- LOAD DAILY DATA ---------- */
  useEffect(() => {
    const loadDay = async () => {
      const auth = JSON.parse(localStorage.getItem("auth"));
      const isoDate = toISODate(selectedDate);
      const key = storageKeyForDate(selectedDate);

      if (auth?.token) {
        const log = await fetchDailyLog(isoDate);
        setSelectedMeals(log?.meals || EMPTY_DAY);
      } else {
        const saved = localStorage.getItem(key);
        setSelectedMeals(saved ? JSON.parse(saved) : EMPTY_DAY);
      }
    };

    loadDay();
  }, [selectedDate]);

  /* ---------- SAVE (DEBOUNCED) ---------- */
  useEffect(() => {
    if (saveTimeout.current) {
      clearTimeout(saveTimeout.current);
    }

    saveTimeout.current = setTimeout(async () => {
      const auth = JSON.parse(localStorage.getItem("auth"));
      const isoDate = toISODate(selectedDate);
      const key = storageKeyForDate(selectedDate);

      if (auth?.token) {
        await saveDailyLog(isoDate, selectedMeals);
      } else {
        localStorage.setItem(key, JSON.stringify(selectedMeals));
      }
    }, 500);

    return () => clearTimeout(saveTimeout.current);
  }, [selectedMeals, selectedDate]);

  /* ---------- TOGGLE SECTION ---------- */
  const toggleSection = (type) => {
    setExpandedMeals(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  /* ---------- TOGGLE MEAL ---------- */
  const toggleMeal = (type, meal) => {
    setSelectedMeals(prev => {
      const exists = prev[type].find(m => m.id === meal.id);
      return {
        ...prev,
        [type]: exists
          ? prev[type].filter(m => m.id !== meal.id)
          : [...prev[type], { ...meal, weight: meal.defaultWeight }]
      };
    });
  };

  /* ---------- UPDATE WEIGHT ---------- */
  const updateWeight = (type, id, weight) => {
    setSelectedMeals(prev => ({
      ...prev,
      [type]: prev[type].map(m =>
        m.id === id ? { ...m, weight: Math.max(0, weight) } : m
      )
    }));
  };

  /* ---------- TOTAL MACROS ---------- */
  const totals = Object.values(selectedMeals)
    .flat()
    .filter(m => m?.macrosPer100g && m.weight)
    .reduce(
      (acc, meal) => {
        const f = meal.weight / 100;
        acc.calories += meal.macrosPer100g.calories * f;
        acc.protein += meal.macrosPer100g.protein * f;
        acc.carbs += meal.macrosPer100g.carbs * f;
        acc.fat += meal.macrosPer100g.fat * f;
        acc.fiber += meal.macrosPer100g.fiber * f;
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
    );

  /* ---------- DATE NAVIGATION ---------- */
  const goToDate = (offset) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + offset);
    navigate(`/day/${toISODate(d)}`);
    setSelectedDate(d);
  };

  const goToToday = () => {
    const today = new Date();
    navigate(`/day/${toISODate(today)}`);
    setSelectedDate(today);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4, pb: 12 }}>
      <Typography variant="h4" fontWeight={700}>
        Daily Tracker
      </Typography>

      {/* DATE CONTROLS */}
      <Box display="flex" alignItems="center" gap={2} sx={{ mt: 2 }}>
        <Button variant="outlined" onClick={() => goToDate(-1)}>
          ◀ Yesterday
        </Button>

        <Typography fontWeight={600}>
          Logging for: {isToday ? "Today" : selectedDate.toDateString()}
        </Typography>

        {!isToday && (
          <Button variant="outlined" onClick={goToToday}>
            Today ▶
          </Button>
        )}
      </Box>

      <Chip
        label={isGymDay ? "GYM DAY" : "REST DAY"}
        color={isGymDay ? "success" : "default"}
        sx={{ my: 2 }}
      />

      {/* MEAL SECTIONS */}
      {MEAL_ORDER.map(type => {
        if (type === "preworkout" && !isGymDay) return null;

       const meals = mealsData[type] || [];

        const isOpen = expandedMeals[type];

        return (
          <Box key={type} sx={{ mt: 3 }}>
            <Box
              display="flex"
              alignItems="center"
              sx={{ cursor: "pointer" }}
              onClick={() => toggleSection(type)}
            >
              <IconButton size="small">
                {isOpen ? <ExpandMoreIcon /> : <ChevronRightIcon />}
              </IconButton>
              <Typography variant="h6">
                {type.toUpperCase()}
              </Typography>
            </Box>

            {isOpen && (
              <Grid container spacing={2} sx={{ mt: 1 }}>
                {meals.map(meal => {
                  const selected = selectedMeals[type].find(
                    m => m.id === meal.id
                  );

                  return (
                    <Grid item xs={12} sm={6} md={4} key={meal.id}>
                      <MealCard
                        meal={meal}
                        selected={Boolean(selected)}
                        selectedMeal={selected}
                        onSelect={() => toggleMeal(type, meal)}
                        onWeightChange={(id, w) =>
                          updateWeight(type, id, w)
                        }
                      />
                    </Grid>
                  );
                })}
              </Grid>
            )}
          </Box>
        );
      })}

      {/* STICKY MACRO BAR */}
      <StickyMacroBar totals={totals} targets={targets} />
    </Container>
  );
}
