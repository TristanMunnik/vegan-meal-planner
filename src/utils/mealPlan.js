// The meal plan is one object keyed by date, then by meal slot:
//
// {
//   "2026-12-07": {
//     "Breakfast": [{ "recipeId": "1", "servings": 2 }],
//     "Dinner":    [{ "recipeId": "42", "servings": 4 }]
//   }
// }
//
// These functions never change the plan they receive. They return a new
// object instead, because React only re-renders when state is a new value.

export function addMeal(plan, date, slot, recipeId, servings) {
  const day = plan[date] ?? {};
  const meals = day[slot] ?? [];
  return {
    ...plan,
    [date]: { ...day, [slot]: [...meals, { recipeId: String(recipeId), servings }] },
  };
}

export function removeMeal(plan, date, slot, index) {
  const day = plan[date] ?? {};
  const meals = (day[slot] ?? []).filter((_, i) => i !== index);
  return { ...plan, [date]: { ...day, [slot]: meals } };
}

export function getMeals(plan, date, slot) {
  return plan[date]?.[slot] ?? [];
}
