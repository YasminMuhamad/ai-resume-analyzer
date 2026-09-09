import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
  base: command === "serve" || process.env.VERCEL ? "/" : "/ai-resume-analyzer/",
  plugins: [tailwindcss(), reactRouter()],
  envDir: false,
  resolve: {
    tsconfigPaths: true,
  },
}));