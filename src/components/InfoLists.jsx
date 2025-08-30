import content from "../content.js";

export default function InfoLists() {
  const c = content;
  return (
    <section className="section info-lists">
      <div className="info-grid">
        <InfoCard title="Mixers" items={c.mixers} />
        <InfoCard title="Alcohol (Well)" items={c.alcohol.well} />
        <InfoCard title="Alcohol (Premium)" items={c.alcohol.premium} />
        <InfoCard title="Garnishes" items={c.garnishes} />
        <InfoCard title="Utensils & Supplies Provided" items={c.utensilsSupplies} />
      </div>
    </section>
  );
}

function InfoCard({ title, items }) {
  return (
    <article className="card">
      <div className="card-inner">
        <h4 className="card-title">{title}</h4>
        <ul className="list">
          {items.map((it, i) => <li key={i}>{it}</li>)}
        </ul>
      </div>
    </article>
  );
}
