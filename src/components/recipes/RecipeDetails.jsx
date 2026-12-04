import { NUTRITION_FIELDS } from '../../constants.js';
import { toIngredientDisplayLines, toInstructionSteps } from '../../utils/ingredients.js';
import { getMissingFields, isWebLink } from '../../utils/recipes.js';

// Read-only view of a recipe. Split into small pieces so each is easy to follow.

function IngredientList({ text }) {
  const lines = toIngredientDisplayLines(text);
  if (!lines.length) return <p className="muted">Not yet recorded.</p>;

  return (
    <ul className="ingredient-list">
      {lines.map((line, index) =>
        line.type === 'heading' ? (
          <li key={index} className="ingredient-list__heading">
            {line.text}
          </li>
        ) : (
          <li key={index}>{line.text}</li>
        ),
      )}
    </ul>
  );
}

function InstructionList({ text }) {
  const steps = toInstructionSteps(text);
  if (!steps.length) return <p className="muted">Not yet recorded.</p>;

  return (
    <ol className="instruction-list">
      {steps.map((step, index) => (
        <li key={index}>{step}</li>
      ))}
    </ol>
  );
}

function NutritionGrid({ recipe }) {
  const values = NUTRITION_FIELDS.filter(({ key }) => recipe[key]);
  if (!values.length) return null;

  return (
    <section className="recipe-section">
      <h3>Nutrition information</h3>
      <div className="nutrition-grid">
        {values.map(({ key, label, unit }) => (
          <div key={key} className="nutrition-grid__item">
            <strong>{recipe[key]}</strong>
            <span>
              {label} · {unit}
            </span>
          </div>
        ))}
      </div>
      <p className="help">
        {recipe.nutritionBasis || 'Check whether these figures are per serving or per recipe.'}
      </p>
    </section>
  );
}

export default function RecipeDetails({ recipe }) {
  const missing = getMissingFields(recipe);

  return (
    <div className="recipe-details">
      {missing.length > 0 && (
        <p className="note">Needs attention: {missing.join(', ')}. Use “Edit recipe” to fill these in.</p>
      )}

      <section className="recipe-section">
        <h3>Ingredients</h3>
        <IngredientList text={recipe.ingredients} />
      </section>

      <section className="recipe-section">
        <h3>Cooking instructions</h3>
        <InstructionList text={recipe.instructions} />
      </section>

      <NutritionGrid recipe={recipe} />

      {recipe.notes && (
        <section className="recipe-section">
          <h3>Alternative / notes</h3>
          <p className="preserve-lines">{recipe.notes}</p>
        </section>
      )}

      {isWebLink(recipe.url) && (
        <a className="recipe-link" href={recipe.url} target="_blank" rel="noopener noreferrer">
          Open original recipe source ↗
        </a>
      )}
    </div>
  );
}
