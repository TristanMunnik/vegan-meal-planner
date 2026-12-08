# My Vegan Meal Planner

Browse a collection of 159 vegan recipes, plan meals for the week and generate a combined shopping list.

Built with React 19 and Vite. Data is saved in your browser (localStorage), so no account is needed.

## Features
- Recipe library with search and filters (category, difficulty, energy, total time, favourites, missing info)
- Recipe details with ingredients, steps and nutrition; edit, add and delete recipes
- Weekly meal planner (Monday to Sunday)
- Shopping list that scales and totals ingredients for the planned week

## Getting started
```bash
npm install
npm run dev      # http://localhost:5173
npm test         # unit tests
npm run build    # production build in dist/
```

## Project structure
```
src/
  App.jsx          shared state + which page is showing
  constants.js     categories, storage keys, nutrition fields
  data/            recipes.json (built-in recipes)
  hooks/           useLocalStorage, useRecipes, useMealPlan
  utils/           pure logic + tests (ingredients, dates, meal plan, shopping list)
  components/      reusable UI (recipes/, planner/, layout/, common/)
  pages/           one component per sidebar section
legacy/            the original single-file version
```

## Roadmap
See `docs/intent/` for planned work: monthly planner, recipe photos, backup import/export.
