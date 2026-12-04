import { useState } from 'react';
import Sidebar from './components/layout/Sidebar.jsx';
import AddToPlanDialog from './components/planner/AddToPlanDialog.jsx';
import RecipeModal from './components/recipes/RecipeModal.jsx';
import { useMealPlan } from './hooks/useMealPlan.js';
import { useRecipes } from './hooks/useRecipes.js';
import ComingSoonPage from './pages/ComingSoonPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import LibraryPage from './pages/LibraryPage.jsx';
import ShoppingListPage from './pages/ShoppingListPage.jsx';
import WeeklyPlannerPage from './pages/WeeklyPlannerPage.jsx';
import { startOfWeek, todayISO } from './utils/dates.js';

const COMING_SOON = {
  monthly: { title: 'Monthly planner', description: 'Plan a whole month at a glance.' },
  wellness: { title: 'Wellness dashboard', description: 'Your personal progress tools, separate from your recipes.' },
  measurements: { title: 'Measurements', description: 'Record weight and body measurements over time.' },
  photos: { title: 'Progress photos', description: 'Keep dated, private photo check-ins.' },
  workouts: { title: 'Workout tracker', description: 'Record activity type, duration and notes.' },
  settings: { title: 'Settings & backups', description: 'Export and restore your recipes, favourites and plans.' },
};

// App is the top of the component tree. It owns the shared state (recipes,
// meal plan, which page is showing, which recipe is open) and passes data
// and functions down to the pages as props.
export default function App() {
  const recipeStore = useRecipes();
  const mealPlan = useMealPlan();

  const [view, setView] = useState('library');
  const [weekStart, setWeekStart] = useState(() => startOfWeek(todayISO()));
  const [openRecipeId, setOpenRecipeId] = useState(null);
  const [quickAddRecipe, setQuickAddRecipe] = useState(null);

  const openRecipe = openRecipeId ? recipeStore.getRecipe(openRecipeId) : null;

  function handleAddRecipe() {
    const id = recipeStore.addRecipe();
    setOpenRecipeId(id);
  }

  function renderPage() {
    switch (view) {
      case 'dashboard':
        return <DashboardPage recipeCount={recipeStore.recipes.length} onNavigate={setView} />;
      case 'library':
        return (
          <LibraryPage
            recipes={recipeStore.recipes}
            isFavourite={recipeStore.isFavourite}
            onToggleFavourite={recipeStore.toggleFavourite}
            onOpenRecipe={setOpenRecipeId}
            onQuickAdd={setQuickAddRecipe}
            onAddRecipe={handleAddRecipe}
          />
        );
      case 'weekly':
        return (
          <WeeklyPlannerPage
            weekStart={weekStart}
            onWeekChange={setWeekStart}
            mealPlan={mealPlan}
            getRecipe={recipeStore.getRecipe}
            onOpenRecipe={setOpenRecipeId}
          />
        );
      case 'shopping':
        return (
          <ShoppingListPage
            weekStart={weekStart}
            onWeekChange={setWeekStart}
            plan={mealPlan.plan}
            getRecipe={recipeStore.getRecipe}
          />
        );
      default:
        return <ComingSoonPage {...COMING_SOON[view]} />;
    }
  }

  return (
    <div className="app-shell">
      <Sidebar activeView={view} onNavigate={setView} />
      <main className="content">{renderPage()}</main>

      {/* "&&" renders the modal only when there is something to show. */}
      {openRecipe && (
        <RecipeModal
          key={openRecipe.id} // A new key resets the modal's state for each recipe.
          recipe={openRecipe}
          isFavourite={recipeStore.isFavourite(openRecipe.id)}
          onToggleFavourite={recipeStore.toggleFavourite}
          onSave={recipeStore.updateRecipe}
          onDelete={recipeStore.deleteRecipe}
          onAddToPlan={mealPlan.addMeal}
          onClose={() => setOpenRecipeId(null)}
        />
      )}

      {quickAddRecipe && (
        <AddToPlanDialog
          recipe={quickAddRecipe}
          onAddToPlan={mealPlan.addMeal}
          onClose={() => setQuickAddRecipe(null)}
        />
      )}
    </div>
  );
}
