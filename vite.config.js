import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves this project from /<repo-name>/.
export default defineConfig({
  plugins: [react()],
  base: "/rhetorical-devices-study/",
});

