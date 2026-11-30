import Constants from "expo-constants";

const policyNotes: Record<string, string> = {
  fingerprint:
    "The runtime version is a hash of the native state, so an update only reaches a build made from the same native code.",
  appVersion: "The runtime version follows the app version, so every build of one app version shares it.",
  sdkVersion: "The runtime version follows the Expo SDK major version.",
  nativeVersion: "The runtime version follows the native version string.",
};

export function describeRuntimePolicy() {
  const configured = Constants.expoConfig?.runtimeVersion;
  const policy = typeof configured === "object" && configured ? configured.policy : undefined;
  if (policy && policyNotes[policy]) return policyNotes[policy];
  return "The runtime version is set by hand. An update only reaches a build with exactly this runtime version.";
}
