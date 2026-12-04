import { useState } from 'react';
import { TIME_FIELDS } from '../../constants.js';
import { getCategories, hasTimeValue } from '../../utils/recipes.js';
import Modal from '../common/Modal.jsx';
import AddToPlanForm from '../planner/AddToPlanForm.jsx';
import RecipeDetails from './RecipeDetails.jsx';
import RecipeEditForm from './RecipeEditForm.jsx';

function metaLine(recipe) {
  return [
    ...TIME_FIELDS.filter(({ key }) => hasTimeValue(recipe[key])).map(({ key, label }) => `${label} ${recipe[key]}`),
    recipe.servings && `Serves ${recipe.servings}`,
    recipe.energy && `Energy ${recipe.energy}`,
    recipe.difficulty && `Difficulty ${recipe.difficulty}`,
  ]
    .filter(Boolean)
    .join(' · ');
}

export default function RecipeModal({ recipe, isFavourite, onToggleFavourite, onSave, onDelete, onAddToPlan, onClose }) {
  // A brand-new recipe has no name yet, so open it straight in edit mode.
  const [isEditing, setIsEditing] = useState(!recipe.name);

  function handleSave(changes) {
    onSave(recipe.id, changes);
    setIsEditing(false);
  }

  function handleDelete() {
    if (window.confirm(`Delete "${recipe.name || 'this recipe'}" from your library?`)) {
      onDelete(recipe.id);
      onClose();
    }
  }

  return (
    <Modal title={recipe.name || 'New recipe'} onClose={onClose}>
      <header className="modal__header">
        <div className="category-label">{getCategories(recipe).join(' · ')}</div>
        <h2>{recipe.name || 'New recipe'}</h2>
        <p className="muted">{metaLine(recipe)}</p>
      </header>

      <div className="modal__body">
        {isEditing ? (
          <RecipeEditForm recipe={recipe} onSave={handleSave} onCancel={() => setIsEditing(false)} />
        ) : (
          <>
            <div className="button-row">
              <button type="button" className="button" onClick={() => setIsEditing(true)}>
                Edit recipe
              </button>
              <button type="button" className="button button--secondary" onClick={() => onToggleFavourite(recipe.id)}>
                {isFavourite ? '♥ Favourite' : '♡ Add to favourites'}
              </button>
              <button type="button" className="button button--secondary" onClick={() => window.print()}>
                Print
              </button>
              <button type="button" className="button button--danger" onClick={handleDelete}>
                Delete
              </button>
            </div>

            <RecipeDetails recipe={recipe} />

            <section className="recipe-section">
              <h3>Add to meal plan</h3>
              <AddToPlanForm recipe={recipe} onAdd={(date, slot, servings) => onAddToPlan(date, slot, recipe.id, servings)} />
            </section>
          </>
        )}
      </div>
    </Modal>
  );
}
