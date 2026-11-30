import { ConfigContext, ExpoConfig } from "expo/config";

const appId = process.env.APP_ID ?? "com.example.channelsurfing";
const isStoreBuild = process.env.EAS_BUILD_PROFILE === "production";

export default ({ config }: ConfigContext): ExpoConfig => {
  const projectId = config.extra?.eas?.projectId ?? process.env.EAS_PROJECT_ID;

  return {
    ...config,
    name: config.name ?? "Channel Surfing",
    slug: config.slug ?? "expo-demo-channel-surfing",
    ios: { ...config.ios, bundleIdentifier: appId },
    android: { ...config.android, package: appId },
    plugins: [...(config.plugins ?? []), ...(isStoreBuild ? [] : ["./plugins/with-cleartext-traffic"])],
    extra: { ...config.extra, ...(projectId ? { eas: { projectId } } : {}) },
    ...(projectId
      ? {
          updates: {
            url: `https://u.expo.dev/${projectId}`,
            requestHeaders: { "expo-channel-name": "production" },
          },
        }
      : {}),
  };
};
