import content from "../content.js";
export default function About() {
  const { title, body } = content.about;
  return (
    <section className="section">
      <h3 className="section-display">{title}</h3>
      <p>{body}</p>
    </section>
  );
}
