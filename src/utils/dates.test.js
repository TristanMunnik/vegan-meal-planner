import { describe, expect, it } from 'vitest';
import { addDays, getWeekDates, startOfWeek, toISODate } from './dates.js';

describe('dates', () => {
  it('formats a local date without shifting the day', () => {
    // 11pm local time must still be the same calendar day.
    expect(toISODate(new Date(2026, 11, 4, 23, 30))).toBe('2026-12-04');
  });

  it('adds days across month boundaries', () => {
    expect(addDays('2026-12-30', 3)).toBe('2027-01-02');
  });

  it('finds the Monday of a week', () => {
    expect(startOfWeek('2026-12-04')).toBe('2026-11-30'); // Friday -> Monday
    expect(startOfWeek('2026-12-06')).toBe('2026-11-30'); // Sunday -> Monday
    expect(startOfWeek('2026-11-30')).toBe('2026-11-30'); // Monday stays
  });

  it('lists the seven days of a week', () => {
    const week = getWeekDates('2026-11-30');
    expect(week).toHaveLength(7);
    expect(week.at(-1)).toBe('2026-12-06');
  });
});
