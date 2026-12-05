import { useEffect, useState } from "react";

// Uses a relative path so the same code works in development (Vite proxy)
// and in production (nginx forwards /api to FastAPI).
const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "/api";

export default function App() {
  const [status, setStatus] = useState("checking...");

  useEffect(() => {
    fetch(`${API_BASE}/health`)
      .then((res) => res.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus("API unreachable"));
  }, []);

  return (
    <main>
      <h1>techyarjun</h1>
      <p>API status: {status}</p>
    </main>
  );
}
