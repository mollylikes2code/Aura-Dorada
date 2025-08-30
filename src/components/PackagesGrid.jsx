import content from "../content.js";

export default function PackagesGrid() {
  const pkgs = content.packages;
  return (
    <section className="section packages">
      <h3 className="section-display">Packages</h3>
      <div className="packages-grid">
        {pkgs.map(p => (
          <article className="card" key={p.id}>
            <div className="card-inner">
              <h4 className="card-title">{p.name}</h4>
              <p className="price">{p.price}</p>
              <ul className="list">
                {p.includes.map((it, i) => <li key={i}>{it}</li>)}
              </ul>
              <p className="muted"><strong>Ideal for:</strong> {p.idealFor}</p>
              {p.notes && <p className="muted">{p.notes}</p>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
