import { useEffect, useState } from 'react';
import { loadJSON, saveJSON } from '../utils/storage.js';

// Works like useState, but the value is also saved to localStorage,
// so it survives a page refresh.
export function useLocalStorage(key, initialValue) {
  // Passing a function to useState means localStorage is only read once,
  // on the first render, not on every render.
  const [value, setValue] = useState(() => loadJSON(key, initialValue));

  useEffect(() => {
    saveJSON(key, value);
  }, [key, value]);

  return [value, setValue];
}
