// The navigation is data, not hard-coded buttons, so adding a page means
// adding one line here (plus the page in App.jsx).
const NAV_SECTIONS = [
  {
    label: 'Workspace',
    items: [
      { view: 'dashboard', icon: '⌂', label: 'Dashboard' },
      { view: 'library', icon: '▤', label: 'Recipe Library' },
      { view: 'weekly', icon: '▦', label: 'Weekly Planner' },
      { view: 'monthly', icon: '▥', label: 'Monthly Planner' },
      { view: 'shopping', icon: '🛒', label: 'Shopping List' },
    ],
  },
  {
    label: 'Wellness',
    items: [
      { view: 'wellness', icon: '♡', label: 'Wellness Dashboard' },
      { view: 'measurements', icon: '⌁', label: 'Measurements' },
      { view: 'photos', icon: '▧', label: 'Progress Photos' },
      { view: 'workouts', icon: '◷', label: 'Workout Tracker' },
    ],
  },
  {
    label: 'Application',
    items: [{ view: 'settings', icon: '⚙', label: 'Settings & Backups' }],
  },
];

export default function Sidebar({ activeView, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">My Vegan Planner</div>
      {NAV_SECTIONS.map((section) => (
        <nav key={section.label} aria-label={section.label}>
          <div className="sidebar__label">{section.label}</div>
          {section.items.map((item) => (
            <button
              key={item.view}
              type="button"
              className={`sidebar__link ${item.view === activeView ? 'is-active' : ''}`}
              aria-current={item.view === activeView ? 'page' : undefined}
              title={item.label}
              onClick={() => onNavigate(item.view)}
            >
              <span className="sidebar__icon" aria-hidden="true">
                {item.icon}
              </span>
              <span className="sidebar__text">{item.label}</span>
            </button>
          ))}
        </nav>
      ))}
    </aside>
  );
}
