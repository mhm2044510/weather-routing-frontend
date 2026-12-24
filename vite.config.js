import { copyFile } from "node:fs/promises";
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

/**
 * GitHub Pages only knows real files, so reloading /history would be a 404.
 * It answers such addresses with 404.html: make that a copy of the app, which
 * then opens the page of the address.
 */
function openAppOnReload() {
  let outDir;
  return {
    name: "open-app-on-reload",
    apply: "build",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      await copyFile(resolve(outDir, "index.html"), resolve(outDir, "404.html"));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), openAppOnReload()],
  // The backend allows this exact port, so fail instead of picking another one.
  server: { port: 5173, strictPort: true },
  // MapLibre is about 1 MB by itself. It is loaded only by pages with a map.
  build: { chunkSizeWarningLimit: 1200 },
  base: "/weather-routing-frontend/",
  test: {
    env: {
      VITE_API_BASE_URL: "http://api.test",
      VITE_MAP_STYLE_URL: "http://map.test/style",
    },
  },
});
