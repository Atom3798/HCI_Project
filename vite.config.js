import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Browsers refuse module scripts and CORS stylesheets on file://. Emitting a
// classic deferred script lets dist/index.html be opened by double-clicking it.
const openFromDisk = {
  name: "open-from-disk",
  apply: "build",
  transformIndexHtml: {
    order: "post",
    handler: (html) =>
      html.replace('<script type="module" crossorigin', "<script defer").replaceAll(" crossorigin", ""),
  },
};

export default defineConfig({
  base: "./",
  plugins: [react(), openFromDisk],
  build: { modulePreload: false, rollupOptions: { output: { format: "iife" } } },
});
