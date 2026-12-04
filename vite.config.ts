import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The invited site: one HTML entry per page, sharing one bundle. The public gate is a separate build
// (vite.gate.config.ts) so nothing from these pages ships to visitors without an invite code.
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    rollupOptions: {
      input: {
        index: "index.html",
        "quinta-da-baleia": "quinta-da-baleia.html",
        ericeira: "ericeira.html",
        madeira: "madeira.html",
        contato: "contato.html",
      },
    },
  },
});
