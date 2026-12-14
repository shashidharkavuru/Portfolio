import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative asset paths so the build works from any folder or subpath
  base: "./",
  build: {
    // three.js is big but it is lazy-loaded (see Hero.jsx), so it never
    // blocks the first paint; silence the size warning for that chunk.
    chunkSizeWarningLimit: 1100
  }
});
