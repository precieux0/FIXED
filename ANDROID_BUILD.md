# Solvelt Logic — Compilation APK Debug via GitHub Actions

Ce projet est une PWA (TanStack Start + React 19) installable sur Android.
Pour générer un **APK debug** sans Android Studio local, un workflow
GitHub Actions est fourni : `.github/workflows/android-debug.yml`.

## Comment ça marche

1. Pousse le code sur GitHub (branche `main`) ou déclenche manuellement le
   workflow depuis l'onglet **Actions** → *Android Debug APK* → **Run
   workflow**.
2. Le job CI :
   - installe Node 20, Java 17 (Temurin) et le SDK Android,
   - construit un bundle statique `dist-mobile/` (SPA, sans SSR),
   - installe `@capacitor/core`, `@capacitor/cli`, `@capacitor/android`,
   - exécute `npx cap add android` (premier lancement) puis `cap sync`,
   - compile l'APK debug avec `./gradlew assembleDebug`.
3. L'APK est déposé en **artefact** sur la page du run, sous le nom
   `solvelt-logic-debug-apk` (`app-debug.apk`).

## Fichiers liés

- `capacitor.config.ts` — `appId: app.solvelt.logic`, `webDir: dist-mobile`.
- `vite.mobile.config.ts` — build Vite simplifié pour la WebView.
- `public/manifest.webmanifest` + `public/icon-*.png` — installable PWA.

## Installation locale (optionnel)

Si tu veux compiler sur ta machine au lieu du CI :

```bash
npm install
npm install --no-save @capacitor/core @capacitor/cli @capacitor/android
npx vite build --config vite.mobile.config.ts --base ./
npx cap add android   # première fois
npx cap sync android
cd android && ./gradlew assembleDebug
```

L'APK sera dans `android/app/build/outputs/apk/debug/app-debug.apk`.

## Notes

- **APK debug** = signé avec la clé debug d'Android, ne nécessite pas de
  keystore. Suffisant pour tester. Pour un APK release signé, il faut
  ajouter un keystore et passer `assembleRelease`.
- Si le workflow échoue à `cap add android`, c'est que le dossier `android/`
  doit être committé après une première génération locale puis re-pushé.

— Conçu et réalisé par **precieux okitakoy**.
