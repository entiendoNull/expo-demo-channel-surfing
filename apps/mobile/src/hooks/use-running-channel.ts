import * as Updates from "expo-updates";

import { buildChannel } from "@/constants/build-channel";
import { getRunningChannel } from "@/utils/running-channel";

export function useRunningChannel() {
  const { currentlyRunning } = Updates.useUpdates();
  return getRunningChannel(
    {
      channel: currentlyRunning.channel,
      isEmbeddedLaunch: currentlyRunning.isEmbeddedLaunch,
      isEmergencyLaunch: currentlyRunning.isEmergencyLaunch,
    },
    buildChannel,
  );
}
