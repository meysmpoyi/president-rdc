import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages publie le projet sous /president-rdc/.
export default defineConfig({
  base: "/president-rdc/",
  plugins: [react()],
  server: { host: "0.0.0.0" },
});
