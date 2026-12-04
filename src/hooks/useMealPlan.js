import { STORAGE_KEYS } from '../constants.js';
import { addMeal, getMeals, removeMeal } from '../utils/mealPlan.js';
import { useLocalStorage } from './useLocalStorage.js';

// Holds the meal plan in state and exposes simple actions for components.
// The actual logic lives in utils/mealPlan.js, so it can be tested without React.
export function useMealPlan() {
  const [plan, setPlan] = useLocalStorage(STORAGE_KEYS.mealPlan, {});

  return {
    plan,
    getMeals: (date, slot) => getMeals(plan, date, slot),
    addMeal: (date, slot, recipeId, servings) =>
      setPlan((previous) => addMeal(previous, date, slot, recipeId, servings)),
    removeMeal: (date, slot, index) => setPlan((previous) => removeMeal(previous, date, slot, index)),
  };
}
