import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        // split vendors into cacheable chunks
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("react-dom") || id.includes("/react/") || id.includes("scheduler")) return "react";
          if (id.includes("motion") || id.includes("framer")) return "motion";
          if (id.includes("gsap") || id.includes("lenis")) return "scroll";
          if (id.includes("react-icons") || id.includes("lucide")) return "icons";
          return "vendor";
        },
      },
    },
  },
});
