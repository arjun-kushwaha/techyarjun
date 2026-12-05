import { experience } from "../data/profile.js";

export default function Experience() {
  // Hidden until you add entries in data/profile.js.
  if (experience.length === 0) return null;

  return (
    <section id="experience" className="section">
      <h2>Experience</h2>
      <ol className="timeline">
        {experience.map((job) => (
          <li key={`${job.role}-${job.company}`}>
            <h3>
              {job.role} <span className="muted">· {job.company}</span>
            </h3>
            <p className="muted">{job.period}</p>
            <p>{job.details}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
