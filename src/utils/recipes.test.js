import { describe, expect, it } from 'vitest';
import { EMPTY_FILTERS, filterRecipes, getCategories, getMissingFields, hasTimeValue, isWebLink } from './recipes.js';

const recipes = [
  { id: '1', name: 'Blueberry Oats', category: 'Breakfast', ingredients: '• oats', total: '5 min', difficulty: 'Easy' },
  { id: '2', name: 'Lentil Soup', category: 'Lunch, Dinner', ingredients: '• lentils', total: '45 min' },
];
const noFavourites = () => false;

describe('recipe helpers', () => {
  it('treats zero times as missing', () => {
    expect(hasTimeValue('0 min')).toBe(false);
    expect(hasTimeValue('')).toBe(false);
    expect(hasTimeValue('5 min')).toBe(true);
  });

  it('reads comma-separated and array categories', () => {
    expect(getCategories({ category: 'Lunch, Dinner' })).toEqual(['Lunch', 'Dinner']);
    expect(getCategories({ categories: ['Snacks'] })).toEqual(['Snacks']);
  });

  it('lists missing required fields', () => {
    expect(getMissingFields(recipes[0])).toEqual(['instructions', 'prep', 'energy']);
  });

  it('only allows http(s) links', () => {
    expect(isWebLink('https://example.com')).toBe(true);
    expect(isWebLink('javascript:alert(1)')).toBe(false);
  });
});

describe('filterRecipes', () => {
  it('returns everything with empty filters', () => {
    expect(filterRecipes(recipes, EMPTY_FILTERS, noFavourites)).toHaveLength(2);
  });

  it('searches names and ingredients, case-insensitively', () => {
    const result = filterRecipes(recipes, { ...EMPTY_FILTERS, search: 'LENTIL' }, noFavourites);
    expect(result.map((r) => r.id)).toEqual(['2']);
  });

  it('filters by category, time and favourites', () => {
    expect(filterRecipes(recipes, { ...EMPTY_FILTERS, category: 'Dinner' }, noFavourites)).toHaveLength(1);
    expect(filterRecipes(recipes, { ...EMPTY_FILTERS, maxMinutes: 15 }, noFavourites)[0].id).toBe('1');
    expect(filterRecipes(recipes, { ...EMPTY_FILTERS, favouritesOnly: true }, (id) => id === '2')[0].id).toBe('2');
  });
});
