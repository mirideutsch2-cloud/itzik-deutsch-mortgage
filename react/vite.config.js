import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

/* three pages, like the HTML funnel: A (index), B, thank-you */
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        b: resolve(__dirname, "b.html"),
        thanks: resolve(__dirname, "thanks.html"),
      },
    },
  },
});
