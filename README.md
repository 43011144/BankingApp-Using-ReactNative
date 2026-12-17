# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

## Authentication API

The sign-in screen calls the Python API in `backend/`. The API delegates account creation and sign-in to Supabase Auth. Supabase Auth owns and verifies passwords; this app never saves password values to a customer table. `backend/supabase/schema.sql` creates a customer profile row linked to each Supabase Auth user and protects it with row-level security.

### Temporary local setup

1. In Supabase, copy the project URL and publishable (or legacy anon) key. Copy `backend/.env.example` to `backend/.env` and set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`. Never use a service-role key in the app or this API.
2. Run `backend/supabase/schema.sql` once in the Supabase SQL Editor.
3. Start the API from `backend/`:

   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

4. Set the root `.env` `EXPO_PUBLIC_API_URL` to an address the app's device can reach:
   - Web on this computer or iOS simulator: `http://localhost:8000`
   - Android emulator: `http://10.0.2.2:8000`
   - Physical phone: `http://<computer-wifi-ip>:8000` (phone and computer must be on the same Wi-Fi)

   This repo's ignored local `.env` is currently set to this computer's Wi-Fi address. If that address changes, update it. The root `.env.example` is only a localhost template.
5. Start Expo from the project root with `npx expo start` and open the app on the same target device. Verify the API is reachable by opening `<API URL>/health` from a browser on the device.

### Permanent Render setup

The root `render.yaml` describes the web service. Push the repository to GitHub, then create a Render Blueprint from that repository. Render will install `backend/requirements.txt` and start the API with the Render-provided port. In the Render service settings, add:

- `SUPABASE_URL`: the Supabase project URL.
- `SUPABASE_PUBLISHABLE_KEY`: the Supabase publishable (or legacy anon) key. Do not use the service-role key.
- `CORS_ORIGINS`: only if you serve the Expo web build; set it to the exact web app origin(s), comma separated. Native mobile requests do not use browser CORS.

After Render deploys, check `https://<your-render-service>.onrender.com/health`. Then set the Expo app's root `.env` (or the Expo build environment) to `EXPO_PUBLIC_API_URL=https://<your-render-service>.onrender.com`, restart Expo, and reload/rebuild the app so the public URL is bundled. This URL is public; never put Supabase secrets in an `EXPO_PUBLIC_` variable.

Supabase email confirmation is controlled by the project's Auth settings. When confirmation is enabled, users must confirm their email before signing in. Use HTTPS for deployed API traffic.

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
