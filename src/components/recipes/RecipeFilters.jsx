import { CATEGORIES, DIFFICULTY_LEVELS, ENERGY_LEVELS, MAX_TIME_OPTIONS, REVIEW_FILTERS } from '../../constants.js';
import { EMPTY_FILTERS } from '../../utils/recipes.js';

// A "controlled" form: the parent owns the filter values and this component
// only reports changes through onChange.
export default function RecipeFilters({ filters, onChange }) {
  function update(key, value) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="filters" role="search">
      <input
        type="search"
        className="filters__search"
        placeholder="Search recipes or ingredients…"
        aria-label="Search recipes"
        value={filters.search}
        onChange={(event) => update('search', event.target.value)}
      />
      <select aria-label="Category" value={filters.category} onChange={(event) => update('category', event.target.value)}>
        <option value="">All categories</option>
        {CATEGORIES.map((category) => (
          <option key={category}>{category}</option>
        ))}
      </select>
      <select aria-label="Record status" value={filters.review} onChange={(event) => update('review', event.target.value)}>
        {REVIEW_FILTERS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <select
        aria-label="Difficulty"
        value={filters.difficulty}
        onChange={(event) => update('difficulty', event.target.value)}
      >
        <option value="">Any difficulty</option>
        {DIFFICULTY_LEVELS.map((level) => (
          <option key={level}>{level}</option>
        ))}
      </select>
      <select aria-label="Energy level" value={filters.energy} onChange={(event) => update('energy', event.target.value)}>
        <option value="">Any energy level</option>
        {ENERGY_LEVELS.map((level) => (
          <option key={level}>{level}</option>
        ))}
      </select>
      <select
        aria-label="Total time"
        value={filters.maxMinutes}
        onChange={(event) => update('maxMinutes', Number(event.target.value))}
      >
        <option value={0}>Any total time</option>
        {MAX_TIME_OPTIONS.map((minutes) => (
          <option key={minutes} value={minutes}>
            {minutes} min or less
          </option>
        ))}
      </select>
      <label className="filters__checkbox">
        <input
          type="checkbox"
          checked={filters.favouritesOnly}
          onChange={(event) => update('favouritesOnly', event.target.checked)}
        />
        Favourites only
      </label>
      <button type="button" className="button button--secondary" onClick={() => onChange(EMPTY_FILTERS)}>
        Clear filters
      </button>
    </div>
  );
}
