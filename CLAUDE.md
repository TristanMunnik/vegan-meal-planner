# Vegan Meal Planner

React 19 + Vite, plain JavaScript (JSX). No backend: data is stored in the browser's localStorage.

## Commands
- `npm run dev`: start the dev server
- `npm test`: run unit tests (Vitest)
- `npm run lint`: oxlint
- `npm run build`: production build

## Structure and patterns
- `src/data/recipes.json`: built-in recipes. Never mutated; user edits are stored separately and merged on top (`applyEdits`).
- `src/utils/`: pure functions with no React. All business logic goes here, with a `*.test.js` beside each file.
- `src/hooks/`: state and persistence (`useLocalStorage`, `useRecipes`, `useMealPlan`).
- `src/components/`: reusable UI, grouped by feature (`recipes/`, `planner/`, `layout/`, `common/`).
- `src/pages/`: one component per sidebar view. `App.jsx` owns shared state and picks the page.
- Shared constants (categories, storage keys, nutrition fields) live in `src/constants.js`.
- State updates are immutable (return new objects/arrays).
- Dates are local `YYYY-MM-DD` strings via `utils/dates.js`. Never use `toISOString()` for dates.
- Pop-ups use the shared `Modal` (native `<dialog>`).
- Only render user-entered links through `isWebLink()`.
- `legacy/` holds the original single-file app for reference only.
