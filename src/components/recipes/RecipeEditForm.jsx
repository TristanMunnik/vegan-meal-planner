import { useState } from 'react';
import { CATEGORIES, DIFFICULTY_LEVELS, ENERGY_LEVELS, NUTRITION_FIELDS } from '../../constants.js';
import { getCategories } from '../../utils/recipes.js';

const TEXT_FIELDS = [
  { key: 'name', label: 'Recipe name', required: true },
  { key: 'url', label: 'Original recipe source URL', type: 'url' },
  { key: 'prep', label: 'Prep time' },
  { key: 'cook', label: 'Cook time' },
  { key: 'fridge', label: 'Fridge / chilling time' },
  { key: 'total', label: 'Total time' },
  { key: 'servings', label: 'Servings' },
];

const LONG_TEXT_FIELDS = [
  { key: 'ingredients', label: 'Ingredients', help: 'One ingredient per line. Lines without a quantity become section headings.' },
  { key: 'instructions', label: 'Cooking instructions', help: 'One step per line.' },
  { key: 'notes', label: 'Notes / modifications' },
];

// Copies only the fields this form edits out of the recipe.
function toFormValues(recipe) {
  const values = { categories: getCategories(recipe), difficulty: recipe.difficulty ?? '', energy: recipe.energy ?? '' };
  [...TEXT_FIELDS, ...LONG_TEXT_FIELDS, ...NUTRITION_FIELDS].forEach(({ key }) => {
    values[key] = recipe[key] ?? '';
  });
  return values;
}

export default function RecipeEditForm({ recipe, onSave, onCancel }) {
  // The form keeps its own copy of the values while you type. Nothing is
  // saved until you press "Save changes".
  const [values, setValues] = useState(() => toFormValues(recipe));

  function setField(key, value) {
    setValues((previous) => ({ ...previous, [key]: value }));
  }

  function toggleCategory(category) {
    setValues((previous) => {
      const selected = previous.categories.includes(category)
        ? previous.categories.filter((c) => c !== category)
        : [...previous.categories, category];
      return { ...previous, categories: selected };
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = Object.fromEntries(
      Object.entries(values).map(([key, value]) => [key, typeof value === 'string' ? value.trim() : value]),
    );
    const categories = trimmed.categories.length ? trimmed.categories : ['Dinner'];
    onSave({ ...trimmed, categories, category: categories.join(', ') });
  }

  return (
    <form className="edit-form" onSubmit={handleSubmit}>
      <div className="edit-form__grid">
        {TEXT_FIELDS.map(({ key, label, type = 'text', required }) => (
          <label key={key} className="field">
            <span>{label}</span>
            <input type={type} value={values[key]} required={required} onChange={(event) => setField(key, event.target.value)} />
          </label>
        ))}

        <label className="field">
          <span>Difficulty</span>
          <select value={values.difficulty} onChange={(event) => setField('difficulty', event.target.value)}>
            <option value="">Select…</option>
            {DIFFICULTY_LEVELS.map((level) => (
              <option key={level}>{level}</option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Energy required</span>
          <select value={values.energy} onChange={(event) => setField('energy', event.target.value)}>
            <option value="">Select…</option>
            {ENERGY_LEVELS.map((level) => (
              <option key={level}>{level}</option>
            ))}
          </select>
        </label>

        <fieldset className="field field--full checkbox-group">
          <legend>Meal categories</legend>
          {CATEGORIES.map((category) => (
            <label key={category}>
              <input
                type="checkbox"
                checked={values.categories.includes(category)}
                onChange={() => toggleCategory(category)}
              />
              {category}
            </label>
          ))}
        </fieldset>

        {LONG_TEXT_FIELDS.map(({ key, label, help }) => (
          <label key={key} className="field field--full">
            <span>{label}</span>
            <textarea rows={8} value={values[key]} onChange={(event) => setField(key, event.target.value)} />
            {help && <small className="help">{help}</small>}
          </label>
        ))}

        <details className="field--full">
          <summary>Nutrition information (per serving)</summary>
          <div className="edit-form__grid">
            {NUTRITION_FIELDS.map(({ key, label, unit }) => (
              <label key={key} className="field">
                <span>
                  {label} ({unit})
                </span>
                <input value={values[key]} onChange={(event) => setField(key, event.target.value)} />
              </label>
            ))}
          </div>
        </details>
      </div>

      <div className="button-row">
        <button type="submit" className="button">
          Save changes
        </button>
        <button type="button" className="button button--secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
