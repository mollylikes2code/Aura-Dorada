import content from "../content.js";

export default function Menu() {
  const m = content.menu;
  return (
    <section className="section menu">
      <h3 className="section-display">Menu</h3>
      <p className="muted">{m.productsOverview}</p>
      <div className="menu-grid">
        <MenuCard title="Basic Cocktails" items={m.basicCocktails} />
        <MenuCard title="Specialty Cocktails" items={m.specialtyCocktails} />
      </div>
    </section>
  );
}

function MenuCard({ title, items }) {
  return (
    <article className="card">
      <div className="card-inner">
        <h4 className="card-title">{title}</h4>
        <ul className="list">
          {items.map((i) => (
            <li key={i.name}><strong>{i.name}</strong> — {i.desc}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
