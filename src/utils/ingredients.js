// Turns free-text ingredient lines ("1½ cups oat milk (unsweetened)")
// into structured data: { quantity, unit, ingredient, notes, ... }.

const UNIT_ALIASES = {
  cup: 'cup', cups: 'cup', c: 'cup',
  tbsp: 'tbsp', tbs: 'tbsp', tablespoon: 'tbsp', tablespoons: 'tbsp',
  tsp: 'tsp', teaspoon: 'tsp', teaspoons: 'tsp',
  g: 'g', gram: 'g', grams: 'g',
  kg: 'kg', kilogram: 'kg', kilograms: 'kg',
  ml: 'ml', millilitre: 'ml', millilitres: 'ml', milliliter: 'ml', milliliters: 'ml',
  l: 'l', litre: 'l', litres: 'l', liter: 'l', liters: 'l',
  oz: 'oz', ounce: 'oz', ounces: 'oz',
  lb: 'lb', lbs: 'lb', pound: 'lb', pounds: 'lb',
  clove: 'clove', cloves: 'clove',
  can: 'can', cans: 'can', tin: 'tin', tins: 'tin',
  bunch: 'bunch', bunches: 'bunch',
  slice: 'slice', slices: 'slice',
  scoop: 'scoop', scoops: 'scoop',
  piece: 'piece', pieces: 'piece',
  pinch: 'pinch', pinches: 'pinch',
  dash: 'dash', dashes: 'dash',
  handful: 'handful', handfuls: 'handful',
  sprig: 'sprig', sprigs: 'sprig',
  leaf: 'leaf', leaves: 'leaf',
  packet: 'packet', packets: 'packet', package: 'package', packages: 'package',
  block: 'block', blocks: 'block',
  stalk: 'stalk', stalks: 'stalk',
};

const UNICODE_FRACTIONS = {
  '½': '1/2', '⅓': '1/3', '⅔': '2/3', '¼': '1/4', '¾': '3/4',
  '⅛': '1/8', '⅜': '3/8', '⅝': '5/8', '⅞': '7/8',
};

// A list marker at the start of a line: "• ", "- ", "* ", "+ " or "1. " / "1) ".
export const LIST_MARKER = /^\s*(?:[•·*+-]\s*|\d+[.)]\s*)/;

// "1 1/2", "3/4", "2.5", "2" or a range like "3-4".
const QUANTITY_PATTERN = /^((?:\d+\s+\d+\/\d+)|(?:\d+\/\d+)|(?:\d+(?:\.\d+)?)|(?:\d+\s*[-–]\s*\d+))(?:\s+|$)(.*)$/;

// "1½" -> "1 1/2", "¾" -> "3/4"
export function normaliseFractions(text) {
  return String(text ?? '')
    .replace(/[½⅓⅔¼¾⅛⅜⅝⅞]/g, (char) => ` ${UNICODE_FRACTIONS[char]}`)
    .replace(/\s+/g, ' ')
    .trim();
}

// "1 1/2" -> 1.5, "3/4" -> 0.75, "2" -> 2. Returns null for ranges or blanks.
export function parseQuantity(text) {
  const value = String(text ?? '').trim();
  if (!value) return null;

  const mixed = value.match(/^(\d+)\s+(\d+)\/(\d+)$/);
  if (mixed) return Number(mixed[1]) + Number(mixed[2]) / Number(mixed[3]);

  const fraction = value.match(/^(\d+)\/(\d+)$/);
  const number = fraction ? Number(fraction[1]) / Number(fraction[2]) : Number(value);
  return Number.isFinite(number) ? number : null;
}

export function parseIngredientLine(rawLine) {
  const source = String(rawLine ?? '').replace(LIST_MARKER, '').trim();
  if (!source) return null;

  const text = normaliseFractions(source);
  let quantity = '';
  let unit = '';
  let ingredient = text;
  let notes = '';
  let needsReview = false;

  const quantityMatch = text.match(QUANTITY_PATTERN);
  if (quantityMatch) {
    quantity = quantityMatch[1].replace(/\s*[-–]\s*/, '–');
    ingredient = quantityMatch[2].trim();
  } else if (/^(?:a )?pinch of /i.test(text)) {
    quantity = '1';
    unit = 'pinch';
    ingredient = text.replace(/^(?:a )?pinch of /i, '');
  } else if (/^dash of /i.test(text)) {
    quantity = '1';
    unit = 'dash';
    ingredient = text.replace(/^dash of /i, '');
  } else {
    needsReview = true; // No quantity found, so a person should check it.
  }

  if (quantity && !unit) {
    const unitMatch = ingredient.match(/^([a-zA-Z]+)\b\s*(.*)$/);
    const knownUnit = unitMatch && UNIT_ALIASES[unitMatch[1].toLowerCase()];
    if (knownUnit) {
      unit = knownUnit;
      ingredient = unitMatch[2].trim();
    } else if (unitMatch) {
      unit = 'item'; // e.g. "2 large leeks" is counted in items.
    }
  }

  const optional = /\boptional\b/i.test(ingredient);

  const bracketed = ingredient.match(/\(([^()]*)\)/);
  if (bracketed) {
    notes = bracketed[1];
    ingredient = ingredient.replace(bracketed[0], '').trim();
  }

  ingredient = ingredient.replace(/\s{2,}/g, ' ').replace(/[;,]\s*$/, '').trim();
  if (!ingredient) {
    ingredient = source;
    needsReview = true;
  }
  if (/see .+ recipe|switch .+ for/i.test(source)) needsReview = true;

  return { quantity, unit, ingredient, notes, optional, sourceText: source, needsReview };
}

// Parses a whole ingredients block. Short lines without a list marker or a
// quantity (e.g. "For the sauce:") are treated as section headings.
export function parseIngredientList(text) {
  let section = '';
  const items = [];

  String(text ?? '').split(/\r?\n/).forEach((rawLine) => {
    const trimmed = rawLine.trim();
    if (!trimmed) return;

    const parsed = parseIngredientLine(rawLine);
    if (!parsed) return; // e.g. a bullet with nothing after it

    const looksLikeHeading =
      !LIST_MARKER.test(rawLine) &&
      parsed.needsReview &&
      !/^(\d|pinch|dash)\b/i.test(trimmed) &&
      trimmed.length < 70 &&
      !/[.!?]$/.test(trimmed);

    if (looksLikeHeading) {
      section = trimmed.replace(/:$/, '');
      return;
    }
    items.push({ ...parsed, section });
  });

  return items;
}

// Splits display text into headings and bullet items for the recipe view.
export function toIngredientDisplayLines(text) {
  return String(text ?? '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const isHeading = !LIST_MARKER.test(line) && !/^[\d½⅓⅔¼¾⅛⅜⅝⅞]/.test(line) && line.length < 90;
      return isHeading
        ? { type: 'heading', text: line.replace(/:$/, '') }
        : { type: 'item', text: line.replace(LIST_MARKER, '') };
    });
}

// Splits instructions into steps and strips any existing "1." numbering.
export function toInstructionSteps(text) {
  return String(text ?? '')
    .split(/\r?\n/)
    .map((line) => line.trim().replace(/^\d+[.)]\s*/, ''))
    .filter(Boolean);
}
