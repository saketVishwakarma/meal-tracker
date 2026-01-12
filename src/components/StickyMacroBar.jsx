import { Paper, Typography, Box, LinearProgress } from "@mui/material";

const FIBER_TARGET = 30; // g per day (adjust if needed)

export default function StickyMacroBar({ totals, targets }) {
  const calorieProgress = Math.min(
    (totals.calories / targets.calories) * 100,
    100
  );

  const fiberProgress = Math.min(
    (totals.fiber / FIBER_TARGET) * 100,
    100
  );

  const remainingCalories = Math.round(
    targets.calories - totals.calories
  );

  return (
    <Paper
      elevation={6}
      sx={{
        position: "sticky",
        bottom: 0,
        zIndex: 1200,
        px: 2,
        py: 1.5,
        backgroundColor: "#fff",
        borderTop: "1px solid #e0e0e0"
      }}
    >
      {/* CALORIES */}
      <Box sx={{ mb: 1 }}>
        <Box display="flex" justifyContent="space-between">
          <Typography fontWeight={600}>
            Calories: {Math.round(totals.calories)} / {targets.calories}
          </Typography>
          <Typography
            color={
              remainingCalories < -100
                ? "error.main"
                : remainingCalories < 0
                ? "warning.main"
                : "text.secondary"
            }
          >
            Remaining: {remainingCalories}
          </Typography>
        </Box>

        <LinearProgress
          variant="determinate"
          value={calorieProgress}
          sx={{ height: 6, borderRadius: 3, mt: 0.5 }}
        />
      </Box>

      {/* MACROS */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        flexWrap="wrap"
        gap={1}
      >
        <Typography variant="body2">
          💪 Protein: {Math.round(totals.protein)} g
        </Typography>

        <Typography variant="body2">
          ⚡ Carbs: {Math.round(totals.carbs)} g
        </Typography>

        <Typography variant="body2">
          🥑 Fat: {Math.round(totals.fat)} g
        </Typography>

        <Typography variant="body2">
          🌾 Fiber: {Math.round(totals.fiber)} / {FIBER_TARGET} g
        </Typography>
      </Box>

      {/* FIBER PROGRESS */}
      <LinearProgress
        variant="determinate"
        value={fiberProgress}
        sx={{
          height: 6,
          borderRadius: 3,
          mt: 1,
          backgroundColor: "#eee"
        }}
      />
    </Paper>
  );
}
