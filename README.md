# Channel surfing with EAS Update

A minimal example of channel surfing with EAS Update. One installed build switches the update channel it asks for at runtime, loads that channel's update, and goes back to its own channel. The channels are dynamic: each pull request publishes to its own `pr-<number>` channel, and the app lists the channels of your EAS project when you open it.

**This is not a production-ready example.**

The travel screens are only there so an update has something visible to change.

To read more:

- [Channel surfing for Expo Updates: how to switch update channels at runtime](https://expo.dev/blog/channel-surfing-for-expo-updates-how-to-switch-update-channels-at-runtime) on the Expo blog
- [Override update configuration at runtime](https://docs.expo.dev/eas-update/override/) in the Expo docs
- [EAS Update](https://docs.expo.dev/eas-update/introduction/) and [EAS Workflows](https://docs.expo.dev/eas/workflows/introduction/)

<p>
  <img src="docs/screenshots/explore.png" width="200" alt="Explore on the production channel" />
  <img src="docs/screenshots/app-updates.png" width="200" alt="The App updates screen" />
  <img src="docs/screenshots/channels.png" width="200" alt="The list of channels" />
  <img src="docs/screenshots/explore-pr-test.png" width="200" alt="Explore after switching to the pr-test channel" />
</p>

## How it works

The app asks EAS Update for the channel in the `expo-channel-name` request header. EAS Build sets that header from the `channel` of the build profile in `eas.json`.

The App updates screen calls `Updates.setUpdateRequestHeadersOverride` with another channel name, checks for an update, downloads it and reloads. "Reset to the build's own channel" removes the override. When a channel has no update for this build, the app puts back the channel it runs now, so a later reload still works.

The list of channels comes from `/api/previews`, an Expo Router API route. The route calls a small server in `apps/previews-server` with `PREVIEWS_API_TOKEN`. The server checks that token, runs `eas channel:list` and returns the channels. A real backend gives EAS CLI an `EXPO_TOKEN`, preferably from a robot user, as described in [Programmatic access](https://docs.expo.dev/accounts/programmatic-access/). This only simulates how an app can get its channels from EAS through an API route without shipping a token. It is not production-ready code. The access check in `apps/mobile/src/server/auth.ts` lets every request through, and both servers run on your own machine.

The workflow in `apps/mobile/.eas/workflows/publish-pr-channel.yml` runs on each pull request. It looks for a build with the same fingerprint, for iOS and Android, and publishes the pull request to `pr-<number>` only for a platform that has one. A pull request that changes native code gets no update until a new build exists.

## Run it

You need Node, pnpm, Xcode or Android Studio, and EAS CLI:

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

`eas init` creates a project on your account, and `eas update:configure` turns on EAS Update. They write your project ID, the owner and the update URL into `app.json`. Add your own `ios.bundleIdentifier` and `android.package` to `app.json` as well.

### 2. Create the environment variables on EAS

The repo holds no values. The previews server reads its settings from EAS environment variables:

```sh
eas env:create --environment production --visibility plaintext --name PREVIEWS_API_URL --value http://localhost:3000/previews
eas env:create --environment production --visibility sensitive --name PREVIEWS_API_TOKEN --value <any long random string>
eas env:pull --environment production
```

The last command writes them to `apps/mobile/.env.local`, which git ignores.

### 3. Build and install the app

```sh
eas build --platform all --profile production-simulator
eas build:run --platform ios --latest
eas build:run --platform android --latest
```

The profile makes an iOS simulator build and an Android APK, both on the `production` channel. Channel surfing does not work in a development build or in Expo Go, because expo-updates is off there.

#### Build on your own machine instead

You still need step 1, because the update URL comes from EAS Update. A local build does not get a channel from `eas.json`, so add it to `app.json` yourself:

```json
{
  "expo": {
    "updates": {
      "requestHeaders": { "expo-channel-name": "production" }
    }
  }
}
```

Then build a release build:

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

The server runs `eas channel:list` with your own `eas login` session. That is enough to try the idea on your machine. To run it the way a real backend would, create a robot user token as described in [Programmatic access](https://docs.expo.dev/accounts/programmatic-access/), and pass it as `EXPO_TOKEN`, which EAS CLI reads by itself:

```sh
EXPO_TOKEN=<robot user token> node --env-file=../mobile/.env.local index.js
```

In another, start the dev server, which serves the API route:

```sh
cd apps/mobile
npx expo start --port 8082
```

The app loads the channel list from `http://localhost:8082`. On Android, forward that port first with `adb reverse tcp:8082 tcp:8082`.

### 5. Publish an update to production

```sh
cd apps/mobile
eas update --channel production --environment production --message "First update"
```

The app downloads it on the next launch and runs it on the launch after that. You can also open Settings, then App updates, and use "Check for an update", "Download the update" and "Reload the app".

### 6. Get a pull request channel

The repo ships a minimal EAS workflow, `apps/mobile/.eas/workflows/publish-pr-channel.yml`, that publishes each pull request to its own `pr-<number>` channel. That is how you would usually automate previews. To use it, commit the `app.json` that EAS CLI filled in, so the workflow can find your project, and connect the GitHub repo to your EAS project in the project settings on expo.dev. Then push a branch with a visible change, for example a new title in `apps/mobile/src/screens/explore/index.tsx`, and open a pull request against `main`.

To try channel surfing without GitHub, publish to a channel by hand instead:

```sh
eas update --channel pr-test --environment production --message "Try a channel"
```

### 7. Switch channels

In the app, go to Settings, then App updates. Tap the `pr-<number>` channel. The app downloads its update and restarts, and the banner on Explore shows the channel name. Tap the banner, then "Reset to the build's own channel" to go back to production.

## Limits

- Android builds allow plain `http` traffic through the `with-cleartext-traffic` plugin, so a release build can reach the local dev server. Remove the plugin for a store build.
