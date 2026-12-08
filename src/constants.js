// App-wide settings in one place, so they are never hard-coded twice.

// localStorage keys. The "_v1"/"_v2" suffix lets us change a data shape later
// without breaking data that is already saved in someone's browser.
export const STORAGE_KEYS = {
  recipeEdits: 'veganPlanner_recipeEdits_v2',
  customRecipes: 'veganPlanner_customRecipes_v1',
  deletedRecipes: 'veganPlanner_deletedRecipes_v1',
  favourites: 'veganPlanner_favourites_v1',
  mealPlan: 'veganPlanner_mealPlan_v1',
};

export const MEAL_SLOTS = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

export const CATEGORIES = ['Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Drinks', 'Sauces & Components'];

export const CATEGORY_STYLES = {
  Breakfast: { color: '#f4e5b8', emoji: '🥣' },
  Lunch: { color: '#dce9d7', emoji: '🥑' },
  Dinner: { color: '#f2d9ce', emoji: '🍲' },
  Snacks: { color: '#e8def0', emoji: '🍓' },
  Drinks: { color: '#d8e8ee', emoji: '🥤' },
  'Sauces & Components': { color: '#e7e1d5', emoji: '🫙' },
};
export const DEFAULT_CATEGORY_STYLE = { color: '#e6e8df', emoji: '🌿' };

export const DIFFICULTY_LEVELS = ['Easy', 'Medium', 'Difficult'];
export const ENERGY_LEVELS = ['Low', 'Medium', 'High'];

// Fields every recipe should have. Used by the "Needs review" filter.
export const REQUIRED_FIELDS = ['ingredients', 'instructions', 'prep', 'total', 'difficulty', 'energy'];

export const TIME_FIELDS = [
  { key: 'prep', label: 'Prep' },
  { key: 'cook', label: 'Cook' },
  { key: 'fridge', label: 'Fridge' },
  { key: 'total', label: 'Total' },
];

export const NUTRITION_FIELDS = [
  { key: 'kcal', label: 'Calories', unit: 'kcal' },
  { key: 'kj', label: 'Energy', unit: 'kJ' },
  { key: 'protein', label: 'Protein', unit: 'g' },
  { key: 'carbs', label: 'Carbohydrates', unit: 'g' },
  { key: 'fat', label: 'Total fat', unit: 'g' },
  { key: 'satFat', label: 'Saturated fat', unit: 'g' },
  { key: 'polyFat', label: 'Polyunsaturated fat', unit: 'g' },
  { key: 'monoFat', label: 'Monounsaturated fat', unit: 'g' },
  { key: 'transFat', label: 'Trans fat', unit: 'g' },
  { key: 'fibre', label: 'Fibre', unit: 'g' },
  { key: 'sugar', label: 'Sugar', unit: 'g' },
  { key: 'sodium', label: 'Sodium', unit: 'mg' },
  { key: 'potassium', label: 'Potassium', unit: 'mg' },
  { key: 'calcium', label: 'Calcium', unit: 'mg' },
  { key: 'iron', label: 'Iron', unit: 'mg' },
  { key: 'vitA', label: 'Vitamin A', unit: 'source unit' },
  { key: 'vitC', label: 'Vitamin C', unit: 'mg' },
  { key: 'magnesium', label: 'Magnesium', unit: 'mg' },
  { key: 'phosphorus', label: 'Phosphorus', unit: 'mg' },
  { key: 'zinc', label: 'Zinc', unit: 'mg' },
];

// Options for the "record status" filter in the recipe library.
export const REVIEW_FILTERS = [
  { value: '', label: 'All recipe records' },
  { value: 'missing', label: 'Needs review / missing information' },
  { value: 'ingredients', label: 'Missing ingredients' },
  { value: 'instructions', label: 'Missing instructions' },
  { value: 'times', label: 'Missing timings' },
  { value: 'difficulty', label: 'Missing difficulty' },
  { value: 'energy', label: 'Missing energy rating' },
  { value: 'nutrition', label: 'Missing nutrition information' },
];

export const MAX_TIME_OPTIONS = [15, 30, 45, 60];
