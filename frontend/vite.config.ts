/// <reference types="vitest/config" />
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

/**
 * When VITE_BACKEND_URL is set (Vercel, production), the frontend talks directly
 * to the Render service — no proxy needed.
 *
 * When it is empty (local dev), the dev server proxies /api, /auth, and /ws to
 * the backend running on port 8000, so no CORS configuration is required.
 */
const backend = "http://127.0.0.1:8000";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5180,
    strictPort: true,
    proxy: {
      "/api": backend,
      "/healthz": backend,
      "/auth": backend,
      // WebSocket proxy: ws: true is required so Vite upgrades the connection.
      "/ws": { target: backend, ws: true },
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    css: false,
  },
});
