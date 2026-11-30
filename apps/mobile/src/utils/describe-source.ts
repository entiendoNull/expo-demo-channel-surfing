import * as Updates from "expo-updates";

export function describeSource(currentlyRunning: Updates.CurrentlyRunningInfo) {
  if (__DEV__ && !currentlyRunning.updateId) {
    return "Dev server bundle";
  }

  if (!Updates.isEnabled || currentlyRunning.isEmbeddedLaunch) {
    return "Embedded in the build";
  }

  return "Downloaded update";
}
