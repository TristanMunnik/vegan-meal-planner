import { describe, expect, it } from 'vitest';
import {
  normaliseFractions,
  parseIngredientLine,
  parseIngredientList,
  parseQuantity,
  toIngredientDisplayLines,
  toInstructionSteps,
} from './ingredients.js';

describe('normaliseFractions', () => {
  it('turns unicode fractions into plain text', () => {
    expect(normaliseFractions('1½ cups')).toBe('1 1/2 cups');
    expect(normaliseFractions('¾ cup')).toBe('3/4 cup');
  });
});

describe('parseQuantity', () => {
  it.each([
    ['2', 2],
    ['2.5', 2.5],
    ['3/4', 0.75],
    ['1 1/2', 1.5],
  ])('parses "%s" as %d', (input, expected) => {
    expect(parseQuantity(input)).toBe(expected);
  });

  it('returns null for blanks and ranges', () => {
    expect(parseQuantity('')).toBeNull();
    expect(parseQuantity('3–4')).toBeNull();
    expect(parseQuantity(undefined)).toBeNull();
  });
});

describe('parseIngredientLine', () => {
  it('splits quantity, unit, ingredient and notes', () => {
    expect(parseIngredientLine('• 1½ cups milk of choice (oat or dairy-free milk)')).toMatchObject({
      quantity: '1 1/2',
      unit: 'cup',
      ingredient: 'milk of choice',
      notes: 'oat or dairy-free milk',
      needsReview: false,
    });
  });

  it('understands "pinch of"', () => {
    expect(parseIngredientLine('Pinch of salt')).toMatchObject({ quantity: '1', unit: 'pinch', ingredient: 'salt' });
  });

  it('counts unknown units as items', () => {
    expect(parseIngredientLine('2 large leeks')).toMatchObject({ quantity: '2', unit: 'item', ingredient: 'large leeks' });
  });

  it('flags lines without a quantity for review', () => {
    expect(parseIngredientLine('black pepper')).toMatchObject({ ingredient: 'black pepper', needsReview: true });
  });

  it('detects optional ingredients', () => {
    expect(parseIngredientLine('1 tbsp vegan Worcestershire optional').optional).toBe(true);
  });

  it('returns null for empty lines', () => {
    expect(parseIngredientLine('   ')).toBeNull();
    expect(parseIngredientLine('•')).toBeNull();
  });
});

describe('parseIngredientList', () => {
  it('assigns section headings to the ingredients below them', () => {
    const items = parseIngredientList('For the sauce:\n• 2 tbsp tahini\n• 1 tsp paprika\n•\n\nTopping\n• 1 cup kale');
    expect(items).toHaveLength(3);
    expect(items[0]).toMatchObject({ ingredient: 'tahini', section: 'For the sauce' });
    expect(items[2]).toMatchObject({ ingredient: 'kale', section: 'Topping' });
  });
});

describe('toIngredientDisplayLines', () => {
  it('separates headings from items', () => {
    expect(toIngredientDisplayLines('Sauce:\n• 2 tbsp tahini\n1 cup oats')).toEqual([
      { type: 'heading', text: 'Sauce' },
      { type: 'item', text: '2 tbsp tahini' },
      { type: 'item', text: '1 cup oats' },
    ]);
  });
});

describe('toInstructionSteps', () => {
  it('removes existing numbering and blank lines', () => {
    expect(toInstructionSteps('1. Mix.\n\n2) Chill.\nServe.')).toEqual(['Mix.', 'Chill.', 'Serve.']);
  });
});
