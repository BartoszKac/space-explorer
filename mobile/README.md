# Nad Głową — aplikacja mobilna

Android app (Angular 22 + Capacitor 9) that answers two questions for a place in Poland:

- **Dziś w nocy** — is it worth looking up tonight? Sky score 0–10 from cloud cover (Open-Meteo), aurora chance and Kp (NOAA SWPC) and visible ISS passes (orbit from CelesTrak, computed on the phone with `satellite.js`).
- **Asteroidy** — close approaches for the next 12 months (NASA/JPL CNEOS) explained in human terms: distance in lunar distances, size compared with familiar objects, hypothetical impact energy and a 3D orbit (Three.js).

Local notifications: visible ISS passes (scheduled 3 days ahead) and aurora chance above a threshold (checked whenever the app is opened or resumed). No API keys or accounts are needed.

## Run in the browser

```bash
npm install
npm start            # http://localhost:4200, /jpl is proxied to ssd-api.jpl.nasa.gov
```

## Build the APK locally

Requires JDK 21 and the Android SDK (`ANDROID_HOME`).

```bash
npx ng build
npx cap sync android
cd android && ./gradlew assembleDebug
# android/app/build/outputs/apk/debug/app-debug.apk
```

## APK from GitHub

`.github/workflows/android-apk.yml` builds the APK on every push to `main`/`master` that touches `mobile/`, or manually from the Actions tab. The APK is attached to a GitHub Release named `apk-<run number>` and uploaded as a workflow artifact. Open the latest release on the phone, download the `.apk` and install it (Android asks to allow installing from the browser).

The build is a debug-signed APK. Each GitHub runner signs it with a fresh debug key, so installing a newer build over an older one may fail with a signature conflict; uninstall the old version first, or add a release keystore to the workflow.

## Structure

```
src/app/
  core/       config (API URLs), location, persisted settings, notifications
  shared/     UI pieces (request state, mini bar chart) and utilities
  features/
    sky/        aurora, clouds, iss (pass prediction), score, alerts, tonight page
    asteroids/  approaches (CAD API), details (SBDB API), size, impact, orbit
    settings/   place and notification settings
```
