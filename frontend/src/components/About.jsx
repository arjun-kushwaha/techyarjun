import { about } from "../data/profile.js";

export default function About() {
  return (
    <section id="about" className="section">
      <h2>About</h2>
      {about.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </section>
  );
}
