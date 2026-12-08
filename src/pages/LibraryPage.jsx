import { useState } from 'react';
import PageHeader from '../components/layout/PageHeader.jsx';
import RecipeCard from '../components/recipes/RecipeCard.jsx';
import RecipeFilters from '../components/recipes/RecipeFilters.jsx';
import { EMPTY_FILTERS, filterRecipes } from '../utils/recipes.js';

export default function LibraryPage({ recipes, isFavourite, onToggleFavourite, onOpenRecipe, onQuickAdd, onAddRecipe }) {
  const [filters, setFilters] = useState(EMPTY_FILTERS);

  // Derived data: worked out from state on every render rather than stored
  // in its own state, so it can never get out of sync with the filters.
  const visibleRecipes = filterRecipes(recipes, filters, isFavourite);

  return (
    <>
      <PageHeader
        eyebrow="Your personal collection"
        title="Recipe library"
        description="Browse, improve and plan from your recipe collection."
      />
      <RecipeFilters filters={filters} onChange={setFilters} />

      <div className="count-line">
        <span>{visibleRecipes.length} recipes</span>
        <button type="button" className="button" onClick={onAddRecipe}>
          + Add recipe
        </button>
      </div>

      {visibleRecipes.length === 0 ? (
        <p className="empty-state">No recipes match these filters.</p>
      ) : (
        <div className="recipe-grid">
          {visibleRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              isFavourite={isFavourite(recipe.id)}
              onOpen={onOpenRecipe}
              onToggleFavourite={onToggleFavourite}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      )}
    </>
  );
}
