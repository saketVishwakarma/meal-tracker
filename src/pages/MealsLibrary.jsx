import { useState } from "react";
import { useMeals } from "../context/MealsContext";
import {
  Container,
  Typography,
  Paper,
  Divider,
  Box,
  TextField,
  Button,
  Stack,
  MenuItem,
  IconButton
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";

const MEAL_TYPES = ["breakfast", "lunch", "preworkout", "dinner"];

const EMPTY_NEW_MEAL = {
  name: "",
  mealType: "lunch",
  defaultWeight: "100",
  macrosPer100g: {
    calories: "",
    protein: "",
    carbs: "",
    fat: "",
    fiber: ""
  },
  tips: ""
};

const toEditForm = (meal) => ({
  name: meal.name,
  mealType: meal.mealType,
  defaultWeight: String(meal.defaultWeight),
  macrosPer100g: {
    calories: String(meal.macrosPer100g.calories),
    protein: String(meal.macrosPer100g.protein),
    carbs: String(meal.macrosPer100g.carbs),
    fat: String(meal.macrosPer100g.fat),
    fiber: String(meal.macrosPer100g.fiber)
  },
  tips: meal.tips || ""
});

export default function MealsLibrary() {
  const { mealsData, setMealsData } = useMeals();

  const [showAdd, setShowAdd] = useState(false);
  const [newMeal, setNewMeal] = useState(EMPTY_NEW_MEAL);

  const [editing, setEditing] = useState(null); // { id, mealType }
  const [editForm, setEditForm] = useState(null);

  /* ---------- ADD CUSTOM MEAL ---------- */
  const addCustomMeal = () => {
    if (!newMeal.name.trim()) return;

    const meal = {
      id: `custom_${Date.now()}`,
      name: newMeal.name,
      mealType: newMeal.mealType,
      defaultWeight: Number(newMeal.defaultWeight),
      tips: newMeal.tips,
      isCustom: true,
      macrosPer100g: {
        calories: Number(newMeal.macrosPer100g.calories || 0),
        protein: Number(newMeal.macrosPer100g.protein || 0),
        carbs: Number(newMeal.macrosPer100g.carbs || 0),
        fat: Number(newMeal.macrosPer100g.fat || 0),
        fiber: Number(newMeal.macrosPer100g.fiber || 0)
      }
    };

    setMealsData(prev => ({
      ...prev,
      [meal.mealType]: [...prev[meal.mealType], meal]
    }));

    setNewMeal(EMPTY_NEW_MEAL);
    setShowAdd(false);
  };

  /* ---------- START EDIT ---------- */
  const startEdit = (meal, mealType) => {
    setEditing({ id: meal.id, mealType });
    setEditForm(toEditForm(meal));
  };

  /* ---------- CANCEL EDIT ---------- */
  const cancelEdit = () => {
    setEditing(null);
    setEditForm(null);
  };

  /* ---------- SAVE EDIT ---------- */
  const saveEdit = () => {
    const updatedMeal = {
      id: editing.id,
      name: editForm.name,
      mealType: editForm.mealType,
      defaultWeight: Number(editForm.defaultWeight),
      tips: editForm.tips,
      isCustom: true,
      macrosPer100g: {
        calories: Number(editForm.macrosPer100g.calories || 0),
        protein: Number(editForm.macrosPer100g.protein || 0),
        carbs: Number(editForm.macrosPer100g.carbs || 0),
        fat: Number(editForm.macrosPer100g.fat || 0),
        fiber: Number(editForm.macrosPer100g.fiber || 0)
      }
    };

    setMealsData(prev => {
      const next = { ...prev };

      // remove from old group
      next[editing.mealType] = next[editing.mealType].filter(
        m => m.id !== editing.id
      );

      // add to new group
      next[editForm.mealType] = [...next[editForm.mealType], updatedMeal];

      return next;
    });

    cancelEdit();
  };

  /* ---------- DELETE ---------- */
  const deleteMeal = (mealType, id) => {
    setMealsData(prev => ({
      ...prev,
      [mealType]: prev[mealType].filter(m => m.id !== id)
    }));
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Meals Library
      </Typography>

      {/* ---------- ADD BUTTON ---------- */}
      <Button
        variant="contained"
        sx={{ mb: 3 }}
        onClick={() => setShowAdd(!showAdd)}
      >
        {showAdd ? "Cancel" : "+ Add Custom Meal"}
      </Button>

      {/* ---------- ADD FORM ---------- */}
      {showAdd && (
        <Paper sx={{ p: 3, mb: 4 }}>
          <Stack spacing={2}>
            <TextField
              label="Meal Name"
              value={newMeal.name}
              onChange={e =>
                setNewMeal({ ...newMeal, name: e.target.value })
              }
            />

            <TextField
              select
              label="Meal Type"
              value={newMeal.mealType}
              onChange={e =>
                setNewMeal({ ...newMeal, mealType: e.target.value })
              }
            >
              {MEAL_TYPES.map(t => (
                <MenuItem key={t} value={t}>
                  {t}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Default Weight (g)"
              value={newMeal.defaultWeight}
              onChange={e =>
                setNewMeal({
                  ...newMeal,
                  defaultWeight: e.target.value
                })
              }
            />

            <Stack direction="row" spacing={1}>
              {["calories", "protein", "carbs", "fat", "fiber"].map(m => (
                <TextField
                  key={m}
                  label={m}
                  value={newMeal.macrosPer100g[m]}
                  onChange={e =>
                    setNewMeal({
                      ...newMeal,
                      macrosPer100g: {
                        ...newMeal.macrosPer100g,
                        [m]: e.target.value
                      }
                    })
                  }
                />
              ))}
            </Stack>

            <TextField
              multiline
              label="Cooking Tips"
              value={newMeal.tips}
              onChange={e =>
                setNewMeal({ ...newMeal, tips: e.target.value })
              }
            />

            <Button variant="contained" onClick={addCustomMeal}>
              Save Meal
            </Button>
          </Stack>
        </Paper>
      )}

      {/* ---------- MEAL LIST ---------- */}
      {MEAL_TYPES.map(type => (
        <Paper key={type} sx={{ p: 3, mb: 4 }}>
          <Typography variant="h6">{type.toUpperCase()}</Typography>
          <Divider sx={{ my: 2 }} />

          {(mealsData[type] || []).map(meal => {
            const isEditing =
              editing?.id === meal.id &&
              editing?.mealType === type;

            return (
              <Box key={meal.id} sx={{ mb: 2 }}>
                {isEditing ? (
                  <Stack spacing={1}>
                    <TextField
                      label="Meal Name"
                      value={editForm.name}
                      onChange={e =>
                        setEditForm({
                          ...editForm,
                          name: e.target.value
                        })
                      }
                    />

                    <TextField
                      select
                      label="Meal Type"
                      value={editForm.mealType}
                      onChange={e =>
                        setEditForm({
                          ...editForm,
                          mealType: e.target.value
                        })
                      }
                    >
                      {MEAL_TYPES.map(t => (
                        <MenuItem key={t} value={t}>
                          {t}
                        </MenuItem>
                      ))}
                    </TextField>

                    <TextField
                      label="Default Weight (g)"
                      value={editForm.defaultWeight}
                      onChange={e =>
                        setEditForm({
                          ...editForm,
                          defaultWeight: e.target.value
                        })
                      }
                    />

                    <Stack direction="row" spacing={1}>
                      {["calories", "protein", "carbs", "fat", "fiber"].map(
                        m => (
                          <TextField
                            key={m}
                            label={m}
                            value={editForm.macrosPer100g[m]}
                            onChange={e =>
                              setEditForm({
                                ...editForm,
                                macrosPer100g: {
                                  ...editForm.macrosPer100g,
                                  [m]: e.target.value
                                }
                              })
                            }
                          />
                        )
                      )}
                    </Stack>

                    <TextField
                      multiline
                      label="Cooking Tips"
                      value={editForm.tips}
                      onChange={e =>
                        setEditForm({
                          ...editForm,
                          tips: e.target.value
                        })
                      }
                    />

                    <Stack direction="row" spacing={1}>
                      <Button
                        startIcon={<SaveIcon />}
                        variant="contained"
                        onClick={saveEdit}
                      >
                        Save
                      </Button>
                      <Button
                        startIcon={<CloseIcon />}
                        onClick={cancelEdit}
                      >
                        Cancel
                      </Button>
                    </Stack>
                  </Stack>
                ) : (
                  <>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography fontWeight={600}>
                        {meal.name}
                      </Typography>

                      {meal.isCustom && (
                        <Box>
                          <IconButton
                            onClick={() => startEdit(meal, type)}
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            color="error"
                            onClick={() =>
                              deleteMeal(type, meal.id)
                            }
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Box>
                      )}
                    </Box>

                    <Typography variant="body2">
                      {meal.macrosPer100g.calories} kcal | P{" "}
                      {meal.macrosPer100g.protein} | C{" "}
                      {meal.macrosPer100g.carbs} | F{" "}
                      {meal.macrosPer100g.fat} | 🌾{" "}
                      {meal.macrosPer100g.fiber}
                    </Typography>
                  </>
                )}
              </Box>
            );
          })}

          {(mealsData[type] || []).length === 0 && (
            <Typography variant="body2" color="text.secondary">
              No meals added
            </Typography>
          )}
        </Paper>
      ))}
    </Container>
  );
}
