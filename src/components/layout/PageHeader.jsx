export default function PageHeader({ eyebrow, title, description, children }) {
  return (
    <header className="page-header">
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h1>{title}</h1>
      {description && <p className="page-header__description">{description}</p>}
      {children}
    </header>
  );
}
