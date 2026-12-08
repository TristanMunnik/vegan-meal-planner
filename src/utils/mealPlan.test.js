import { describe, expect, it } from 'vitest';
import { addMeal, getMeals, removeMeal } from './mealPlan.js';

describe('mealPlan', () => {
  it('adds a meal without changing the original plan', () => {
    const original = {};
    const plan = addMeal(original, '2026-12-07', 'Dinner', 42, 4);

    expect(getMeals(plan, '2026-12-07', 'Dinner')).toEqual([{ recipeId: '42', servings: 4 }]);
    expect(original).toEqual({});
  });

  it('removes a meal by its position', () => {
    let plan = addMeal({}, '2026-12-07', 'Lunch', 1, 2);
    plan = addMeal(plan, '2026-12-07', 'Lunch', 2, 2);
    plan = removeMeal(plan, '2026-12-07', 'Lunch', 0);

    expect(getMeals(plan, '2026-12-07', 'Lunch')).toEqual([{ recipeId: '2', servings: 2 }]);
  });

  it('returns an empty list for empty slots', () => {
    expect(getMeals({}, '2026-12-07', 'Breakfast')).toEqual([]);
  });
});
