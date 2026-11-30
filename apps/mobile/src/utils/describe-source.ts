import * as Updates from "expo-updates";

export function describeSource(currentlyRunning: Updates.CurrentlyRunningInfo) {
  if (!Updates.isEnabled) return __DEV__ ? "Dev server bundle" : "Embedded in the build";
  if (__DEV__ && !currentlyRunning.updateId) return "Dev server bundle";
  return currentlyRunning.isEmbeddedLaunch ? "Embedded in the build" : "Downloaded update";
}
