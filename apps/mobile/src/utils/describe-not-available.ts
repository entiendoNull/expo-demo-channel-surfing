import { UpdateCheckResultNotAvailableReason } from "expo-updates";

export function describeNotAvailable(reason?: UpdateCheckResultNotAvailableReason) {
  switch (reason) {
    case UpdateCheckResultNotAvailableReason.NO_UPDATE_AVAILABLE_ON_SERVER:
      return "The channel has no newer update for this platform and runtime version.";

    case UpdateCheckResultNotAvailableReason.UPDATE_REJECTED_BY_SELECTION_POLICY:
      return "The channel has an update, but it does not match this build.";

    case UpdateCheckResultNotAvailableReason.UPDATE_PREVIOUSLY_FAILED:
      return "The newest update on the channel failed to launch on this device before.";

    case UpdateCheckResultNotAvailableReason.ROLLBACK_REJECTED_BY_SELECTION_POLICY:
      return "The channel has a rollback that does not match this build.";

    case UpdateCheckResultNotAvailableReason.ROLLBACK_NO_EMBEDDED:
      return "The channel has a rollback, but this build has no embedded update.";

    default:
      return "No update to load.";
  }
}
