import * as Updates from "expo-updates";

import { canRunUpdateActions } from "@/constants/updates";

type UpdateState = {
  isChecking: boolean;
  isDownloading: boolean;
  isRestarting: boolean;
  isStartupProcedureRunning: boolean;
  isUpdateAvailable: boolean;
  isUpdatePending: boolean;
  isEmergencyLaunch: boolean;
  progressPercent: string | null;
};

export function describeUpdateStatus(state: UpdateState) {
  if (!canRunUpdateActions) {
    return Updates.isEnabled
      ? "Running from the dev server, so there is no update to act on."
      : "expo-updates is disabled in this build.";
  }
  if (state.isEmergencyLaunch) {
    return "An update failed to start, so the app runs the bundle built into it. Reset to the build's own channel, then close and reopen the app.";
  }
  if (state.isRestarting) return "Restarting…";
  if (state.isDownloading) return state.progressPercent ? `Downloading… ${state.progressPercent}` : "Downloading…";
  if (state.isChecking) return "Checking the server for a newer update…";
  if (state.isStartupProcedureRunning) return "Still finishing the startup check…";
  if (state.isUpdatePending) return "An update is downloaded and waiting. Reload to run it.";
  if (state.isUpdateAvailable) return "An update is available on the server. Download it to run it.";
  return "Running the newest update this device has seen.";
}
