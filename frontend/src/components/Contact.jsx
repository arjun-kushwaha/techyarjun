import { profile } from "../data/profile.js";

export default function Contact() {
  const { email, linkedin, github } = profile.links;

  return (
    <section id="contact" className="section">
      <h2>Contact</h2>
      <p>Open to conversations about software development, DevOps and Linux infrastructure.</p>
      <div className="actions">
        {email && (
          <a className="button primary" href={email}>
            Email me
          </a>
        )}
        {linkedin && (
          <a className="button" href={linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        )}
        <a className="button" href={github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
      <footer className="footer">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </section>
  );
}
