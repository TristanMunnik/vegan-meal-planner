import { addDays, startOfWeek, todayISO } from '../../utils/dates.js';

// Lets the user move between weeks. Always reports a Monday.
export default function WeekPicker({ weekStart, onChange }) {
  return (
    <div className="week-picker">
      <button type="button" className="button button--secondary" onClick={() => onChange(addDays(weekStart, -7))}>
        ‹ Previous
      </button>
      <label>
        Week starting{' '}
        <input
          type="date"
          value={weekStart}
          onChange={(event) => event.target.value && onChange(startOfWeek(event.target.value))}
        />
      </label>
      <button type="button" className="button button--secondary" onClick={() => onChange(addDays(weekStart, 7))}>
        Next ›
      </button>
      <button type="button" className="button button--secondary" onClick={() => onChange(startOfWeek(todayISO()))}>
        This week
      </button>
    </div>
  );
}
