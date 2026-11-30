# Channel surfing with EAS Update

This is a minimal example. It shows one thing: dynamic update channels. Each pull request publishes its JavaScript to its own `pr-<number>` channel, and one installed build of the app can switch to that channel, load its update, and go back to the channel it was built with.

It leaves out what a production app needs: store builds in CI, a production publish workflow, real access control on the channel list, source maps, and monitoring. The travel screens only exist so that an update has something visible to change.

## How it works

- A build asks EAS Update for updates on the channel it was built with, through the `expo-channel-name` request header.
- The App updates screen calls `Updates.setUpdateRequestHeadersOverride` with another channel name, checks for an update, downloads it and reloads. "Reset to the build's own channel" removes the override.
- When a channel has no update for this build, the override goes back to the channel the app runs now, so a later reload still works.
- The list of channels comes from `/api/previews`, an Expo Router API route. It calls a small server in `apps/previews-server` that runs `eas channel:list`, so no Expo token ever ships in the app.

| Path | What it is |
| --- | --- |
| `apps/mobile` | The Expo app |
| `apps/mobile/src/screens/updates` | The App updates screen |
| `apps/mobile/.eas/workflows/publish-pr-channel.yml` | The workflow that publishes each pull request to `pr-<number>` |
| `apps/previews-server` | The server that lists the channels of your EAS project |

## Run it

You need Node 24, pnpm 10, Xcode with an iOS simulator (or Android Studio with an emulator), and EAS CLI 24.12 or newer, logged in:

```sh
npm install -g eas-cli
eas login
```

### 1. Install and set up EAS

```sh
pnpm install
cd apps/mobile
eas init
eas update:configure
```

`eas init` creates a project on your account. `eas update:configure` turns on EAS Update. Together they write your project ID, the owner and the update URL into `app.json` in your clone. `app.json` also sets the build channel as the `expo-channel-name` request header. EAS Build sets the same channel from the profile in `eas.json`, but only in the native config, so the app's JavaScript reads it from `app.json`. A local build needs it there too. Keep the two values the same.

### 2. Create the environment variables on EAS

The repo holds no values. The previews server reads its settings from EAS environment variables in the `production` environment:

```sh
eas env:create --environment production --visibility plaintext --name PREVIEWS_API_URL --value http://localhost:3000/previews
eas env:create --environment production --visibility sensitive --name PREVIEWS_API_TOKEN --value <any long random string>
```

Then pull them into `apps/mobile/.env.local`, which git ignores:

```sh
eas env:pull --environment production
```

### 3. Build and install the app

Build on EAS with the `production-simulator` profile, then install the build on a running simulator or emulator:

```sh
eas build --platform all --profile production-simulator
eas build:run --platform ios --latest
eas build:run --platform android --latest
```

The first build asks for the iOS bundle identifier and the Android package name, and writes them to `app.json`. The profile makes an iOS simulator build and an Android APK.

This is a release build on the `production` channel. Channel surfing does not work in a development build or in Expo Go, because expo-updates is off there.

#### Build on your own machine instead

You still need step 1, because the update URL comes from EAS Update. Add `ios.bundleIdentifier` and `android.package` to `app.json` yourself, then:

```sh
cd apps/mobile
npx expo run:ios --configuration Release
npx expo run:android --variant release
```

### 4. Start the two servers

In one terminal, start the previews server:

```sh
cd apps/previews-server
node --env-file=../mobile/.env.local index.js
```

In another, start the dev server, which serves the API route:

```sh
cd apps/mobile
npx expo start --port 8082
```

The release build loads the channel list from the dev server at `http://localhost:8082`. On Android, forward that port first with `adb reverse tcp:8082 tcp:8082`.

### 5. Publish an update to production

```sh
cd apps/mobile
eas update --channel production --environment production --message "First update"
```

Open the app, go to Settings, then App updates, and tap "Check for an update" and "Download the update", then "Reload the app". The app now runs the production update.

### 6. Get a pull request channel

Commit the `app.json` that EAS CLI filled in, so the workflow can find your project. Connect the GitHub repo to your EAS project (project settings on expo.dev, then GitHub). Then push a branch with a visible change, for example a new title in `apps/mobile/src/screens/explore/index.tsx`, and open a pull request against `main`. The workflow publishes it to `pr-<number>`.

Without GitHub, publish to a channel by hand:

```sh
eas update --channel pr-test --environment production --message "Try a channel"
```

### 7. Surf

In the app, go to Settings, then App updates, and tap "Refresh the list". Tap the `pr-<number>` channel. The app downloads the update and restarts, and Explore shows a banner with the channel name. Tap "Reset to the build's own channel" to go back to production.

## Limits

- The runtime version follows the app version. The workflow publishes every pull request, also one that changes native code, so such a pull request needs a new build before its update can run.
- `apps/mobile/src/server/auth.ts` lets every request through. A real app checks the user there before it lists channels.
- The channel list needs the local dev server, because the API route runs there. A real app hosts the route, for example with EAS Hosting.
- Android builds allow plain `http` traffic (the `with-cleartext-traffic` plugin), so a release build can reach the local dev server. Remove the plugin for a store build.
