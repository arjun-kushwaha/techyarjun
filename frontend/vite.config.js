import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // In development, forward /api requests to the FastAPI backend.
    // In production, nginx does this job instead.
    proxy: {
      "/api": "http://127.0.0.1:8000",
    },
  },
});
