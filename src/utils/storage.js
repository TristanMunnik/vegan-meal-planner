// Safe wrappers around localStorage.
// JSON.parse throws on corrupt data, and localStorage can be unavailable
// (private browsing, storage full), so we never let either crash the app.

export function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Could not save "${key}" to localStorage`, error);
  }
}
