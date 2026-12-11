import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The repo is published from docs/ on GitHub Pages at /habbah/, so the base
// has to match the repo name for deep links to resolve.
export default defineConfig({
  base: "/habbah/",
  plugins: [react()],
  build: {
    outDir: "docs",
    emptyOutDir: true,
  },
});
