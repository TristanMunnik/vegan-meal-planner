# React migration

Status: draft (awaiting approval)

## Problem
The original planner (`legacy/Vegan_Meal_Planner_Development_Release_36.html`) is one 373 KB file:
recipe data, CSS and minified JavaScript mixed together, with CSS patched release by release.
It is hard to read, change or test.

## Who it's for
People planning vegan meals for the week; and the developers maintaining the code.

## Success criteria
- App runs with `npm run dev` and builds with `npm run build`.
- Recipe data lives in its own JSON file, separate from code.
- Core flows work: browse/filter recipes, favourites, view/edit/add/delete a recipe,
  add a recipe to a day, weekly planner, shopping list.
- Logic (parsing, dates, plan, shopping list) is covered by unit tests.

## Scope
In: the core flows listed above, a clean folder structure and a single organised stylesheet.

Non-goals for this step (follow-ups):
- Monthly planner, plus the multi-date calendar in quick-add
- Recipe photos (IndexedDB)
- Structured ingredient-row editor (Required / Optional / Alternative, Reviewed flags)
- "Create my adapted version"
- Backup export/import
- Wellness pages (still placeholders, as in the original)

## Risks
- Saved data from the old HTML file will not appear automatically: localStorage is per site,
  and the meal plan format changed (one key instead of one per week). A backup importer can convert it later.

## Open questions
- Which follow-up first: photos, monthly planner or backup import?
