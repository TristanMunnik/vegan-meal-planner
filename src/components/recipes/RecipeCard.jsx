import { TIME_FIELDS } from '../../constants.js';
import { getCategories, getCategoryStyle, getMissingFields, hasTimeValue } from '../../utils/recipes.js';

export default function RecipeCard({ recipe, isFavourite, onOpen, onToggleFavourite, onQuickAdd }) {
  const { color, emoji } = getCategoryStyle(recipe);
  const missingCount = getMissingFields(recipe).length;
  const times = TIME_FIELDS.filter(({ key }) => hasTimeValue(recipe[key]));
  const name = recipe.name || 'Untitled recipe';

  // The buttons sit inside the clickable card, so stopPropagation() stops a
  // click on them from also opening the recipe.
  function handleFavourite(event) {
    event.stopPropagation();
    onToggleFavourite(recipe.id);
  }
  function handleQuickAdd(event) {
    event.stopPropagation();
    onQuickAdd(recipe);
  }

  return (
    <article className="recipe-card">
      <div className="recipe-card__cover" style={{ background: color }}>
        <span className="recipe-card__emoji" aria-hidden="true">
          {emoji}
        </span>
        <div className="recipe-card__actions">
          <button
            type="button"
            className="icon-button"
            onClick={handleFavourite}
            aria-pressed={isFavourite}
            aria-label={isFavourite ? `Remove ${name} from favourites` : `Add ${name} to favourites`}
          >
            {isFavourite ? '♥' : '♡'}
          </button>
          <button type="button" className="icon-button" onClick={handleQuickAdd} aria-label={`Add ${name} to meal plan`}>
            +
          </button>
        </div>
      </div>

      <div className="recipe-card__body">
        <div className="category-label">{getCategories(recipe).join(' · ')}</div>
        <h2 className="recipe-card__title">
          {/* A real button makes the card usable with the keyboard. */}
          <button type="button" className="recipe-card__open" onClick={() => onOpen(recipe.id)}>
            {name}
          </button>
        </h2>
        {missingCount > 0 && <span className="badge badge--warning">{missingCount} details missing</span>}

        <div className="recipe-card__meta">
          {times.map(({ key, label }) => (
            <span key={key} className="recipe-card__time">
              {label} {recipe[key]}
            </span>
          ))}
          {recipe.difficulty && <span className="badge">Difficulty: {recipe.difficulty}</span>}
          {recipe.energy && <span className="badge">Energy: {recipe.energy}</span>}
          {times.length === 0 && !recipe.difficulty && !recipe.energy && <span>Add timings and ratings</span>}
        </div>
      </div>
    </article>
  );
}
