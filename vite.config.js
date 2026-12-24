import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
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
