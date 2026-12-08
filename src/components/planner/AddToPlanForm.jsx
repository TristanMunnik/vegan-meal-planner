import { useState } from 'react';
import { MEAL_SLOTS } from '../../constants.js';
import { getCategories } from '../../utils/recipes.js';
import { formatDay, todayISO } from '../../utils/dates.js';

// Picks a sensible default meal slot from the recipe's category.
function defaultSlot(recipe) {
  return getCategories(recipe).find((category) => MEAL_SLOTS.includes(category)) ?? 'Dinner';
}

export default function AddToPlanForm({ recipe, onAdd }) {
  const [date, setDate] = useState(todayISO());
  const [slot, setSlot] = useState(() => defaultSlot(recipe));
  const [servings, setServings] = useState(2);
  const [confirmation, setConfirmation] = useState('');

  function handleSubmit(event) {
    event.preventDefault(); // Stop the browser reloading the page on submit.
    onAdd(date, slot, Math.max(1, Number(servings) || 1));
    setConfirmation(`Added to ${slot} on ${formatDay(date)}.`);
  }

  return (
    <form className="add-to-plan" onSubmit={handleSubmit}>
      <label className="field">
        <span>Date</span>
        <input type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
      </label>
      <label className="field">
        <span>Meal</span>
        <select value={slot} onChange={(event) => setSlot(event.target.value)}>
          {MEAL_SLOTS.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Servings</span>
        <input type="number" min="1" value={servings} onChange={(event) => setServings(event.target.value)} />
      </label>
      <button type="submit" className="button">
        Add to plan
      </button>
      {/* role=status makes screen readers announce the message. */}
      <p className="add-to-plan__status" role="status">
        {confirmation}
      </p>
    </form>
  );
}
