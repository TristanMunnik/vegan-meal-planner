import PageHeader from '../components/layout/PageHeader.jsx';

export default function DashboardPage({ recipeCount, onNavigate }) {
  const tiles = [
    { eyebrow: 'Recipe collection', title: `${recipeCount} recipes`, text: 'Browse, edit and save favourites', view: 'library' },
    { eyebrow: 'Meal planning', title: 'Weekly planner', text: 'Plan meals and batch servings', view: 'weekly' },
    { eyebrow: 'Groceries', title: 'Shopping list', text: 'Built from your planned meals', view: 'shopping' },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Your personal cooking space"
        title="Welcome to your planner"
        description="Your recipes, weekly meals and personal wellness tools, together in one place."
      />
      <div className="tile-grid">
        {tiles.map((tile) => (
          <button key={tile.view} type="button" className="tile" onClick={() => onNavigate(tile.view)}>
            <span className="eyebrow">{tile.eyebrow}</span>
            <strong>{tile.title}</strong>
            <span className="help">{tile.text}</span>
          </button>
        ))}
      </div>
    </>
  );
}
