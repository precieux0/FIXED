import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "app.solvelt.logic",
  appName: "Solvelt Logic",
  // Dossier statique servi par WebView. Le workflow CI génère ce dossier
  // à partir du build Vite (voir .github/workflows/android-debug.yml).
  webDir: "dist-mobile",
  android: {
    allowMixedContent: false,
  },
};

export default config;
