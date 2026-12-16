import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // "/api" wali saari request backend (port 3000) pe bhej do
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
});
