import * as Updates from "expo-updates";

export const notAvailableReasons: Record<Updates.UpdateCheckResultNotAvailableReason, string> = {
  [Updates.UpdateCheckResultNotAvailableReason.NO_UPDATE_AVAILABLE_ON_SERVER]:
    "The channel has no newer update for this platform and runtime version.",
  [Updates.UpdateCheckResultNotAvailableReason.UPDATE_REJECTED_BY_SELECTION_POLICY]:
    "The channel has an update, but it does not match this build.",
  [Updates.UpdateCheckResultNotAvailableReason.UPDATE_PREVIOUSLY_FAILED]:
    "The newest update on the channel failed to launch on this device before.",
  [Updates.UpdateCheckResultNotAvailableReason.ROLLBACK_REJECTED_BY_SELECTION_POLICY]:
    "The channel has a rollback that does not match this build.",
  [Updates.UpdateCheckResultNotAvailableReason.ROLLBACK_NO_EMBEDDED]:
    "The channel has a rollback, but this build has no embedded update.",
};
