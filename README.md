# SmartAgro

SmartAgro is a smart farming management system built in phases. Phase 1 contains the responsive React + Vite web foundation and dashboard experience.

## Phase 1 web app

```powershell
npm install
npm run dev
```

Open the local Vite URL shown in the terminal. For a production build:

```powershell
npm run build
```

The commands above should be run from the repository root. The root workspace delegates the web app commands to [frontend/](./frontend/).

The current dashboard uses clearly labeled Demo data. Live weather, soil readings, authentication, and backend services are introduced in later phases.

## Expo Android mobile app

The new React Native client lives in [mobile/](./mobile). It includes the mobile dashboard, disease image capture, crop recommendation form, marketplace, irrigation, reports, farmer profile, and Telugu/English/Hindi selection. Screens that need external services are explicitly labeled until their API integrations are configured.

```powershell
npm run install:mobile
npm run mobile
```

Press `a` in Expo CLI to open an Android emulator, or scan the QR code with Expo Go on a development device. For the Android camera flow, grant camera and photo-library permissions. Set `EXPO_PUBLIC_API_URL` to the backend API URL; Android emulators use `http://10.0.2.2:5000/api` by default.

For a standalone Android build, install EAS CLI, authenticate with Expo, and run:

```powershell
npx eas build:configure
npx eas build --platform android --profile preview
```

The preview build produces an installable APK. Use an AAB profile for Play Store submission. Before production release, connect the JWT auth, MongoDB, Cloudinary, Python ML, and IoT services; the mobile screens do not invent disease or sensor results.

## Backend Step 1

```powershell
Copy-Item backend/.env.example backend/.env
# Edit backend/.env and set MongoDB plus strong JWT secrets.
npm install
npm --workspace backend run dev
```

The API health check is available at `http://localhost:5000/api/health`. MongoDB must be running before starting the API.
