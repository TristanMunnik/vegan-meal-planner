import { MEAL_SLOTS } from '../constants.js';
import { getWeekDates } from './dates.js';
import { parseQuantity } from './ingredients.js';
import { getMeals } from './mealPlan.js';

// Adds up the ingredients for every meal planned in one week.
// Quantities are scaled by planned servings ÷ the recipe's servings.
export function buildShoppingList(plan, weekStart, getRecipe) {
  const totals = new Map();
  const needsAttention = [];
  const recipeNames = new Set();
  let mealCount = 0;

  for (const date of getWeekDates(weekStart)) {
    for (const slot of MEAL_SLOTS) {
      for (const meal of getMeals(plan, date, slot)) {
        const recipe = getRecipe(meal.recipeId);
        if (!recipe) continue;

        mealCount += 1;
        recipeNames.add(recipe.name);
        const scale = (Number(meal.servings) || 1) / (Number(recipe.servings) || 1);

        for (const item of recipe.ingredientItems ?? []) {
          const name = String(item.ingredient ?? '').trim();
          if (!name || item.optional || item.ingredientType === 'optional') continue;

          if (item.ingredientType === 'alternative' || item.alternativeGroup) {
            needsAttention.push({ name, recipe: recipe.name, reason: 'Alternative: choose one option' });
            continue;
          }

          const quantity = parseQuantity(item.quantity);
          if (quantity === null) {
            needsAttention.push({ name, recipe: recipe.name, reason: 'Quantity not specified' });
            continue;
          }

          const unit = item.unit === 'item' ? '' : String(item.unit ?? '').toLowerCase();
          const key = `${name.toLowerCase()}|${unit}`;
          const total = totals.get(key) ?? { name, unit, quantity: 0 };
          total.quantity += quantity * scale;
          totals.set(key, total);
        }
      }
    }
  }

  return {
    items: [...totals.values()].sort((a, b) => a.name.localeCompare(b.name)),
    needsAttention,
    mealCount,
    recipeCount: recipeNames.size,
  };
}
