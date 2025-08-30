export default function BestSellers() {
  // Placeholder items; replace with real images later
  const items = [1, 2, 3, 4];

  return (
    <section className="best-sellers">
      <h3 className="section-display">OUR BEST SELLERS</h3>
      <div className="best-grid">
        {items.map((n) => (
          <div className="best-item" key={n} aria-label={`Best seller ${n}`} />
        ))}
      </div>
    </section>
  );
}
