import content from "../content.js";
export default function Contact() {
  const c = content.contact;
  return (
    <section className="section contact">
      <h3 className="section-display">{c.title}</h3>
      <p className="muted">{c.note}</p>
      <ul className="list">
        <li><strong>Phone:</strong> {c.phone}</li>
        <li><strong>Email:</strong> {c.email}</li>
      </ul>
    </section>
  );
}
