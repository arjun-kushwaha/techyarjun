import { profile } from "../data/profile.js";

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="avatar" aria-hidden="true">
        {profile.photo ? (
          <img src={profile.photo} alt={profile.name} />
        ) : (
          <span>{initials(profile.name)}</span>
        )}
      </div>
      <p className="eyebrow">{profile.location}</p>
      <h1>{profile.name}</h1>
      <p className="title">{profile.title}</p>
      <p className="tagline">{profile.tagline}</p>
      <div className="actions">
        <a className="button primary" href="#projects">
          View projects
        </a>
        <a className="button" href={profile.links.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </section>
  );
}
