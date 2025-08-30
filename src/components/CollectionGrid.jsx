export default function CollectionGrid() {
  const cards = [
    { title: "New Arrivals", cta: "shop now" },
    { title: "On Sale", cta: "shop now" },
    { title: "Best Seller", cta: "shop now" },
    { title: "All Items", cta: "shop now" },
  ];

  return (
    <section className="collections">
      <h2 className="section-kicker">Our</h2>
      <h3 className="section-display">COLLECTION</h3>

      <div className="collection-grid">
        {cards.map((c) => (
          <article className="card" key={c.title}>
            <div className="card-inner">
              <h4 className="card-title">{c.title}</h4>
              <button className="btn btn-sm">{c.cta}</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
