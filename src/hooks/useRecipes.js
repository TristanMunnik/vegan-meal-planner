import { useCallback, useMemo } from 'react';
import { STORAGE_KEYS } from '../constants.js';
import baseRecipes from '../data/recipes.json';
import { parseIngredientList } from '../utils/ingredients.js';
import { applyEdits } from '../utils/recipes.js';
import { useLocalStorage } from './useLocalStorage.js';

const EMPTY_RECIPE = {
  name: '',
  category: 'Dinner',
  url: '',
  notes: '',
  ingredients: '',
  instructions: '',
  prep: '',
  cook: '',
  fridge: '',
  total: '',
  servings: '2',
  energy: '',
  difficulty: '',
  ingredientItems: [],
};

// Everything to do with the recipe collection lives here. The built-in
// recipes (recipes.json) are never changed; the user's changes are stored
// separately and layered on top, so "reset" is always possible.
export function useRecipes() {
  const [edits, setEdits] = useLocalStorage(STORAGE_KEYS.recipeEdits, {});
  const [customRecipes, setCustomRecipes] = useLocalStorage(STORAGE_KEYS.customRecipes, []);
  const [deletedIds, setDeletedIds] = useLocalStorage(STORAGE_KEYS.deletedRecipes, []);
  const [favouriteIds, setFavouriteIds] = useLocalStorage(STORAGE_KEYS.favourites, []);

  // useMemo: only rebuild the list when one of its inputs changes.
  const recipes = useMemo(() => {
    const deleted = new Set(deletedIds.map(String));
    return [...baseRecipes, ...customRecipes]
      .filter((recipe) => !deleted.has(String(recipe.id)))
      .map((recipe) => applyEdits(recipe, edits[recipe.id]));
  }, [edits, customRecipes, deletedIds]);

  const recipesById = useMemo(
    () => new Map(recipes.map((recipe) => [String(recipe.id), recipe])),
    [recipes],
  );

  // useCallback keeps the same function between renders (until the recipes
  // change), so pages that memoise on getRecipe don't recalculate needlessly.
  const getRecipe = useCallback((id) => recipesById.get(String(id)), [recipesById]);

  function updateRecipe(id, changes) {
    const next = { ...changes };
    // If the ingredient text changed, re-parse it so the structured list
    // (used by the shopping list) stays in step with what the user typed.
    if ('ingredients' in changes && changes.ingredients !== getRecipe(id)?.ingredients) {
      next.ingredientItems = parseIngredientList(changes.ingredients);
      next.ingredientsSource = changes.ingredients;
    }
    setEdits((previous) => ({ ...previous, [id]: { ...previous[id], ...next } }));
  }

  function addRecipe() {
    const recipe = { ...EMPTY_RECIPE, id: `custom-${Date.now()}` };
    setCustomRecipes((previous) => [...previous, recipe]);
    return recipe.id;
  }

  function deleteRecipe(id) {
    setDeletedIds((previous) => [...previous, String(id)]);
    setFavouriteIds((previous) => previous.filter((favId) => favId !== String(id)));
  }

  function isFavourite(id) {
    return favouriteIds.includes(String(id));
  }

  function toggleFavourite(id) {
    const key = String(id);
    setFavouriteIds((previous) =>
      previous.includes(key) ? previous.filter((favId) => favId !== key) : [...previous, key],
    );
  }

  return { recipes, getRecipe, updateRecipe, addRecipe, deleteRecipe, isFavourite, toggleFavourite };
}
