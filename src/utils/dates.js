// Dates are stored as "YYYY-MM-DD" strings in the user's local time zone.
// We avoid date.toISOString() because it converts to UTC, which can shift
// a date to the previous or next day depending on where the user lives.

export function toISODate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseISODate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function todayISO() {
  return toISODate(new Date());
}

export function addDays(isoDate, days) {
  const date = parseISODate(isoDate);
  date.setDate(date.getDate() + days);
  return toISODate(date);
}

// Weeks start on Monday. getDay() returns 0 for Sunday, so we shift it.
export function startOfWeek(isoDate) {
  const date = parseISODate(isoDate);
  const daysSinceMonday = (date.getDay() + 6) % 7;
  return addDays(isoDate, -daysSinceMonday);
}

export function getWeekDates(weekStart) {
  return Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
}

export function formatDay(isoDate) {
  return parseISODate(isoDate).toLocaleDateString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}
