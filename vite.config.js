import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => ({
  base: "./",
  plugins: [react()],
  define: mode === "local-file" ? { "process.env.NODE_ENV": JSON.stringify("production") } : undefined,
  build: mode === "local-file" ? {
    outDir: "visualizar",
    lib: { entry: "src/main.jsx", name: "VillaSerena", formats: ["iife"], fileName: () => "site.js" },
  } : {},
}));
