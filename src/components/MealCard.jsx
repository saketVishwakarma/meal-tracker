import { useState } from "react";
import {
  Card,
  CardContent,
  Checkbox,
  Typography,
  Box,
  TextField,
  Slider,
  Button,
  Stack,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent
} from "@mui/material";

import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { suggestGrams } from "../utils/autoSuggest";

export default function MealCard({
  meal,
  selected,
  selectedMeal,
  remaining,
  onSelect,
  onWeightChange
}) {
  const [openTips, setOpenTips] = useState(false);

  const weight = selectedMeal?.weight ?? meal.defaultWeight;

  const calorieSuggest = suggestGrams({
    remaining: remaining?.calories,
    macroPer100g: meal.macrosPer100g.calories
  });

  const proteinSuggest = suggestGrams({
    remaining: remaining?.protein,
    macroPer100g: meal.macrosPer100g.protein
  });

  const carbSuggest = suggestGrams({
    remaining: remaining?.carbs,
    macroPer100g: meal.macrosPer100g.carbs
  });

  return (
    <>
      <Card
  sx={{
    height: "100%",
    display: "flex",
    flexDirection: "column",
    border: selected ? "2px solid #2e7d32" : "1px solid #ddd"
  }}
>

        <CardContent sx={{ flexGrow: 1 }}>

          {/* HEADER */}
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            sx={{ cursor: "pointer" }}
            onClick={onSelect}
          >
            <Box display="flex" alignItems="center" gap={1}>
              <Typography fontWeight={600}>{meal.name}</Typography>

              {/* INFO ICON */}
              {meal.tips && (
                <IconButton
                  size="small"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenTips(true);
                  }}
                >
                  <InfoOutlinedIcon fontSize="small" />
                </IconButton>
              )}
            </Box>

            <Checkbox checked={selected} />
          </Box>

          <Typography variant="body2" color="text.secondary">
  Per 100g → {meal.macrosPer100g.calories} kcal |
  P {meal.macrosPer100g.protein}g |
  C {meal.macrosPer100g.carbs}g |
  F {meal.macrosPer100g.fat}g |
  🌾 Fiber {meal.macrosPer100g.fiber}g
</Typography>


          {/* CONTROLS */}
          {selected && (
            <Box
              sx={{ mt: 1 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* WEIGHT INPUT */}
              <TextField
                type="number"
                size="small"
                label={`Weight (${meal.unit})`}
                value={weight}
                onChange={(e) =>
                  onWeightChange(meal.id, Number(e.target.value))
                }
                sx={{ mt: 1, width: 140 }}
              />

              {/* SLIDER */}
              <Slider
                value={weight}
                min={0}
                max={400}
                step={5}
                onChange={(_, val) =>
                  onWeightChange(meal.id, val)
                }
                sx={{ mt: 2 }}
              />

              {/* QUICK BUTTONS */}
              <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                {[25, 50, 100].map((val) => (
                  <Button
                    key={val}
                    size="small"
                    variant="outlined"
                    onClick={() =>
                      onWeightChange(meal.id, weight + val)
                    }
                  >
                    +{val}g
                  </Button>
                ))}
              </Stack>

              {/* AUTO-SUGGEST */}
              <Stack spacing={0.5} sx={{ mt: 1 }}>
                {calorieSuggest && (
                  <Button
                    size="small"
                    onClick={() =>
                      onWeightChange(meal.id, calorieSuggest)
                    }
                  >
                    🎯 Calories → {calorieSuggest}g
                  </Button>
                )}

                {proteinSuggest && (
                  <Button
                    size="small"
                    onClick={() =>
                      onWeightChange(meal.id, proteinSuggest)
                    }
                  >
                    💪 Protein → {proteinSuggest}g
                  </Button>
                )}

                {carbSuggest && (
                  <Button
                    size="small"
                    onClick={() =>
                      onWeightChange(meal.id, carbSuggest)
                    }
                  >
                    ⚡ Carbs → {carbSuggest}g
                  </Button>
                )}
              </Stack>
            </Box>
          )}
        </CardContent>
      </Card>

      {/* COOKING TIPS MODAL */}
      <Dialog
        open={openTips}
        onClose={() => setOpenTips(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>How to make {meal.name}</DialogTitle>
        <DialogContent>
          <Typography variant="body1" sx={{ whiteSpace: "pre-line" }}>
            {meal.tips}
          </Typography>
        </DialogContent>
      </Dialog>
    </>
  );
}
