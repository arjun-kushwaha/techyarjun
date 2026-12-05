// All portfolio content lives here. Edit this file to update the site.
// Items marked TODO are placeholders to replace with your own details.

export const profile = {
  name: "Arjun Kushwaha",
  title: "Software Developer & DevOps Engineer",
  tagline:
    "I build web applications and run them reliably on Linux servers, from code to deployment.",
  location: "India",
  // Path to your photo inside frontend/public/, for example "/photo.jpg".
  // Leave empty to show initials instead.
  photo: "/photo.png",
  links: {
    github: "https://github.com/arjun-kushwaha",
    email: "mailto:arjun.pche@gmail.com",
    linkedin: "https://www.linkedin.com/in/arjun-kushwa",
  },
};

export const about = [
  "I work across the whole stack: Python and FastAPI on the backend, React on the frontend, and PostgreSQL for data.",
  "I also manage the servers those applications run on. I set up Ubuntu Linux, harden SSH, configure firewalls and intrusion protection, serve sites through nginx, and secure them with HTTPS.",
];

export const skillGroups = [
  {
    title: "Development",
    items: ["Python", "FastAPI", "JavaScript", "React", "Vite", "PostgreSQL", "SQLAlchemy", "Git"],
  },
  {
    title: "DevOps & Linux",
    items: [
      "Ubuntu Linux",
      "Bash",
      "nginx",
      "systemd",
      "UFW firewall",
      "Fail2Ban",
      "SSH hardening",
      "Let's Encrypt (Certbot)",
    ],
  },
];

export const projects = [
  {
    name: "Self-hosted VPS platform",
    description:
      "A production-style server on Ubuntu 26.04: hardened SSH with key-based login, a UFW firewall, Fail2Ban, automatic security updates, nginx, PostgreSQL, and HTTPS on a custom domain.",
    tags: ["Linux", "nginx", "PostgreSQL", "Security"],
    link: "",
  },
  {
    name: "techyarjun (this portfolio)",
    description:
      "This site: a React and Vite frontend with a FastAPI backend, deployed to my own VPS behind nginx.",
    tags: ["React", "Vite", "FastAPI", "nginx"],
    link: "https://github.com/arjun-kushwaha/techyarjun",
  },
  {
    name: "Hisaab: GST and accounting software",
    description:
      "Accounting and invoicing software for GST-registered businesses in India. Features include GSTR-1, 2A and 2B imports with reconciliation, AI-assisted bank statement mapping, automatic P&L and balance sheet, ledger automation, payroll sheets, and e-invoice and e-way bill generation.",
    tags: ["FastAPI", "React", "PostgreSQL", "GST", "Accounting"],
    link: "https://hisaab.phoneme.in",
  },
  // TODO: add your other projects here, using the same shape.
];

// Leave empty to hide the section until you add entries.
export const experience = [
  // Example:
  // { role: "Software Developer", company: "Company name", period: "2024 – Present", details: "What you did." },
];
