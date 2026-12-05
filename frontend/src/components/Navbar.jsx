import { profile } from "../data/profile.js";

const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <a href="#top" className="brand">
        {profile.name}
      </a>
      <nav aria-label="Main">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`}>
            {s.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
