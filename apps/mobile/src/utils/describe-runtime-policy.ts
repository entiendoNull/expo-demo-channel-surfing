import Constants from "expo-constants";

function configuredPolicy() {
  const configured = Constants.expoConfig?.runtimeVersion;

  if (typeof configured === "object" && configured) {
    return configured.policy;
  }

  return undefined;
}

export function describeRuntimePolicy() {
  switch (configuredPolicy()) {
    case "fingerprint":
      return "The runtime version is a hash of the native state, so an update only reaches a build made from the same native code.";

    case "appVersion":
      return "The runtime version follows the app version, so every build of one app version shares it.";

    case "sdkVersion":
      return "The runtime version follows the Expo SDK major version.";

    case "nativeVersion":
      return "The runtime version follows the native version string.";

    default:
      return "The runtime version is set by hand. An update only reaches a build with exactly this runtime version.";
  }
}
