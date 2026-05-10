// Configuration Vite SPA statique pour la WebView Android (Capacitor).
// Indépendante du build web SSR (TanStack Start). Entry: index.html à la racine
// → src/main.mobile.tsx (RouterProvider avec hash history).
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

export default defineConfig({
  plugins: [
    tsconfigPaths(),
    // Génère routeTree.gen.ts à partir de src/routes.
    tanstackRouter({ target: "react", autoCodeSplitting: true }),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: { "@": path.resolve(__dirname, "src") },
  },
  // base "./" → chemins relatifs, indispensable pour file:// dans la WebView.
  base: "./",
  build: {
    outDir: "dist-mobile",
    emptyOutDir: true,
  },
});
