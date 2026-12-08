import { useMemo, useState } from 'react';
import PageHeader from '../components/layout/PageHeader.jsx';
import WeekPicker from '../components/planner/WeekPicker.jsx';
import { buildShoppingList } from '../utils/shopping.js';

function formatQuantity(quantity) {
  return quantity.toLocaleString(undefined, { maximumFractionDigits: 2 });
}

export default function ShoppingListPage({ weekStart, onWeekChange, plan, getRecipe }) {
  // Which items have been ticked off. Kept in memory only for now.
  const [checked, setChecked] = useState(() => new Set());

  // useMemo: only recalculate when the plan or week changes, not on every tick.
  const list = useMemo(() => buildShoppingList(plan, weekStart, getRecipe), [plan, weekStart, getRecipe]);

  function toggle(key) {
    setChecked((previous) => {
      const next = new Set(previous);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  return (
    <>
      <PageHeader
        eyebrow="Groceries"
        title="Shopping list"
        description="A combined ingredient list for the meals planned in the selected week. Quantities are estimates."
      >
        <WeekPicker weekStart={weekStart} onChange={onWeekChange} />
      </PageHeader>

      {list.mealCount === 0 ? (
        <p className="empty-state">No meals planned for this week. Add recipes in the weekly planner first.</p>
      ) : (
        <>
          <div className="count-line">
            <span>
              {list.mealCount} planned meals · {list.recipeCount} different recipes. Optional ingredients are left out.
            </span>
            <button type="button" className="button button--secondary" onClick={() => window.print()}>
              Print list
            </button>
          </div>

          <ul className="shopping-list">
            {list.items.map((item) => {
              const key = `${item.name}|${item.unit}`;
              return (
                <li key={key}>
                  <label className={checked.has(key) ? 'is-checked' : ''}>
                    <input type="checkbox" checked={checked.has(key)} onChange={() => toggle(key)} />
                    {formatQuantity(item.quantity)} {item.unit} {item.name}
                  </label>
                </li>
              );
            })}
          </ul>

          {list.needsAttention.length > 0 && (
            <section className="panel">
              <h2>Needs your attention</h2>
              <ul>
                {list.needsAttention.map((item, index) => (
                  <li key={index}>
                    {item.name} <span className="muted">({item.recipe})</span>: {item.reason}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </>
  );
}
