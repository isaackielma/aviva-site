import { defineConfig } from "vite";

// The public invite gate, built on its own so it carries none of the site's content.
// Served at /gate/ by server.ts; the preview build (VITE_PREVIEW=1) uses relative paths instead.
export default defineConfig({
  root: "gate",
  base: process.env.VITE_PREVIEW === "1" ? "./" : "/gate/",
  publicDir: false,
  build: { outDir: "../dist-gate", emptyOutDir: true },
});
