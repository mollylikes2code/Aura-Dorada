import content from "../content.js";
export default function Terms() {
  return (
    <section className="section terms">
      <h3 className="section-display">Terms & Conditions</h3>
      <ol className="list numbered">
        {content.terms.map((t, i) => <li key={i}>{t}</li>)}
      </ol>
    </section>
  );
}
