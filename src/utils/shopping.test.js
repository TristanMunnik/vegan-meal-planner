import { describe, expect, it } from 'vitest';
import { addMeal } from './mealPlan.js';
import { buildShoppingList } from './shopping.js';

const oats = {
  id: '1',
  name: 'Overnight Oats',
  servings: '2',
  ingredientItems: [
    { quantity: '1', unit: 'cup', ingredient: 'oats' },
    { quantity: '1 1/2', unit: 'tbsp', ingredient: 'chia seeds' },
    { quantity: '', unit: '', ingredient: 'berries' },
    { quantity: '1', unit: 'tbsp', ingredient: 'maple syrup', optional: true },
  ],
};
const getRecipe = (id) => (id === '1' ? oats : undefined);

describe('buildShoppingList', () => {
  it('scales and totals ingredients across the week', () => {
    let plan = addMeal({}, '2026-11-30', 'Breakfast', '1', 2); // 1x the recipe
    plan = addMeal(plan, '2026-12-01', 'Breakfast', '1', 4); // 2x the recipe

    const list = buildShoppingList(plan, '2026-11-30', getRecipe);

    expect(list.mealCount).toBe(2);
    expect(list.recipeCount).toBe(1);
    expect(list.items).toEqual([
      { name: 'chia seeds', unit: 'tbsp', quantity: 4.5 },
      { name: 'oats', unit: 'cup', quantity: 3 },
    ]);
  });

  it('skips optional ingredients and flags missing quantities', () => {
    const plan = addMeal({}, '2026-11-30', 'Breakfast', '1', 2);
    const list = buildShoppingList(plan, '2026-11-30', getRecipe);

    expect(list.items.map((item) => item.name)).not.toContain('maple syrup');
    expect(list.needsAttention).toEqual([
      { name: 'berries', recipe: 'Overnight Oats', reason: 'Quantity not specified' },
    ]);
  });

  it('ignores meals outside the selected week and deleted recipes', () => {
    let plan = addMeal({}, '2026-12-07', 'Breakfast', '1', 2); // next week
    plan = addMeal(plan, '2026-11-30', 'Dinner', 'deleted', 2);

    expect(buildShoppingList(plan, '2026-11-30', getRecipe).mealCount).toBe(0);
  });
});
