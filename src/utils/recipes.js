import { CATEGORY_STYLES, DEFAULT_CATEGORY_STYLE, NUTRITION_FIELDS, REQUIRED_FIELDS } from '../constants.js';
import { parseIngredientList } from './ingredients.js';

// "0 min" or "" means "no time recorded"; "5 min" or "1 hr" is a real value.
export function hasTimeValue(value) {
  const text = String(value ?? '').trim();
  return Boolean(text) && !/^0+(?:\.0+)?(?:\s*(?:min(?:ute)?s?|hr?s?|hours?))?$/i.test(text);
}

// "25 min" -> 25. Returns 0 when no number is found.
export function parseMinutes(value) {
  const match = String(value ?? '').match(/\d+/);
  return match ? Number(match[0]) : 0;
}

// A recipe can belong to several categories. Older data stores them as a
// comma-separated string, newer data as an array.
export function getCategories(recipe) {
  const raw = Array.isArray(recipe.categories)
    ? recipe.categories
    : String(recipe.category || 'Dinner').split(',');
  return [...new Set(raw.map((c) => String(c).trim()).filter(Boolean))];
}

export function getCategoryStyle(recipe) {
  return CATEGORY_STYLES[getCategories(recipe)[0]] ?? DEFAULT_CATEGORY_STYLE;
}

export function getMissingFields(recipe) {
  return REQUIRED_FIELDS.filter((key) => !String(recipe[key] ?? '').trim());
}

export function hasNutrition(recipe) {
  return NUTRITION_FIELDS.some(({ key }) => String(recipe[key] ?? '').trim());
}

// Only http(s) links are rendered. A URL typed by the user such as
// "javascript:..." would otherwise run code when clicked.
export function isWebLink(url) {
  return /^https?:\/\//i.test(String(url ?? '').trim());
}

// Combines a built-in recipe with the user's saved edits.
export function applyEdits(recipe, edit = {}) {
  const merged = { ...recipe, ...edit };
  if (!merged.ingredientItems?.length && merged.ingredients) {
    merged.ingredientItems = parseIngredientList(merged.ingredients);
  }
  return merged;
}

function matchesReviewFilter(recipe, reviewFilter) {
  switch (reviewFilter) {
    case 'missing':
      return getMissingFields(recipe).length > 0;
    case 'times':
      return ['prep', 'cook', 'total'].some((key) => !hasTimeValue(recipe[key]));
    case 'nutrition':
      return !hasNutrition(recipe);
    case 'ingredients':
    case 'instructions':
    case 'difficulty':
    case 'energy':
      return !String(recipe[reviewFilter] ?? '').trim();
    default:
      return true;
  }
}

export const EMPTY_FILTERS = {
  search: '',
  category: '',
  review: '',
  favouritesOnly: false,
  difficulty: '',
  energy: '',
  maxMinutes: 0,
};

export function filterRecipes(recipes, filters, isFavourite) {
  const search = filters.search.trim().toLowerCase();

  return recipes.filter((recipe) => {
    if (search) {
      const haystack = [recipe.name, recipe.category, recipe.ingredients, recipe.keyIngredients, recipe.notes]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    if (filters.category && !getCategories(recipe).includes(filters.category)) return false;
    if (filters.favouritesOnly && !isFavourite(recipe.id)) return false;
    if (filters.difficulty && recipe.difficulty !== filters.difficulty) return false;
    if (filters.energy && recipe.energy !== filters.energy) return false;
    if (filters.maxMinutes) {
      const minutes = parseMinutes(recipe.total);
      if (minutes === 0 || minutes > filters.maxMinutes) return false;
    }
    return matchesReviewFilter(recipe, filters.review);
  });
}
