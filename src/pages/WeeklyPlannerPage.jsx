import PageHeader from '../components/layout/PageHeader.jsx';
import WeekPicker from '../components/planner/WeekPicker.jsx';
import { MEAL_SLOTS } from '../constants.js';
import { formatDay, getWeekDates, todayISO } from '../utils/dates.js';
import { getCategoryStyle } from '../utils/recipes.js';

function PlannedMeal({ recipe, servings, onOpen, onRemove }) {
  const { emoji } = getCategoryStyle(recipe);
  return (
    <div className="planned-meal">
      <span className="planned-meal__thumb" aria-hidden="true">
        {emoji}
      </span>
      <button type="button" className="planned-meal__name" onClick={onOpen}>
        <strong>{recipe.name}</strong>
        <small>Serves {servings}</small>
      </button>
      <button type="button" className="planned-meal__remove" onClick={onRemove} aria-label={`Remove ${recipe.name}`}>
        ×
      </button>
    </div>
  );
}

export default function WeeklyPlannerPage({ weekStart, onWeekChange, mealPlan, getRecipe, onOpenRecipe }) {
  const today = todayISO();

  return (
    <>
      <PageHeader
        eyebrow="Meal planning"
        title="Your weekly plan"
        description="Use the + button on a recipe card to add it to a day. Plans are saved in this browser."
      >
        <WeekPicker weekStart={weekStart} onChange={onWeekChange} />
      </PageHeader>

      <div className="week">
        {getWeekDates(weekStart).map((date) => (
          <section key={date} className={`day ${date === today ? 'day--today' : ''}`} aria-label={formatDay(date)}>
            <h2 className="day__heading">{formatDay(date)}</h2>
            {MEAL_SLOTS.map((slot) => {
              const meals = mealPlan.getMeals(date, slot);
              return (
                <div key={slot} className="slot">
                  <div className="slot__name">{slot}</div>
                  {meals.length === 0 && <div className="slot__empty">—</div>}
                  {meals.map((meal, index) => {
                    const recipe = getRecipe(meal.recipeId);
                    if (!recipe) return null; // The recipe was deleted.
                    return (
                      <PlannedMeal
                        key={`${meal.recipeId}-${index}`}
                        recipe={recipe}
                        servings={meal.servings}
                        onOpen={() => onOpenRecipe(recipe.id)}
                        onRemove={() => mealPlan.removeMeal(date, slot, index)}
                      />
                    );
                  })}
                </div>
              );
            })}
          </section>
        ))}
      </div>
    </>
  );
}
