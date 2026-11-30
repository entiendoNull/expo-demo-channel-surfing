import * as Updates from "expo-updates";
import { useCallback, useState } from "react";

import { buildChannel } from "@/constants/build-channel";
import { notAvailableReasons } from "@/constants/not-available-reasons";
import { useRunningChannel } from "@/hooks/use-running-channel";
import { getChannelOverride } from "@/utils/channel-override";
import { describeError } from "@/utils/describe-error";

export function useChannelSurf() {
  const runningChannel = useRunningChannel();
  const [pending, setPending] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const restoreRunningChannel = useCallback(() => {
    Updates.setUpdateRequestHeadersOverride(getChannelOverride(runningChannel, buildChannel));
  }, [runningChannel]);

  const loadAndReload = useCallback(
    async (channel: string, reloadWithoutUpdate: boolean) => {
      const check = await Updates.checkForUpdateAsync();
      if (!check.isAvailable && !reloadWithoutUpdate) {
        restoreRunningChannel();
        setStatus(
          `${check.reason ? notAvailableReasons[check.reason] : "No update to load."} The app stays on "${runningChannel ?? "its build"}".`,
        );
        return;
      }
      if (check.isAvailable) {
        setStatus(`Downloading the newest "${channel}" update…`);
        await Updates.fetchUpdateAsync();
      }
      if (Updates.isEmergencyLaunch) {
        setStatus("Close and reopen the app to finish.");
        return;
      }
      setStatus("Restarting…");
      await Updates.reloadAsync();
    },
    [restoreRunningChannel, runningChannel],
  );

  const surfTo = useCallback(
    async (channel: string) => {
      setPending(channel);
      setStatus(`Pointing this build at "${channel}"…`);
      try {
        Updates.setUpdateRequestHeadersOverride({ "expo-channel-name": channel });
        await loadAndReload(channel, false);
      } catch (error) {
        restoreRunningChannel();
        setStatus(describeError(error));
      } finally {
        setPending(null);
      }
    },
    [loadAndReload, restoreRunningChannel],
  );

  const resetToBuildChannel = useCallback(async () => {
    const channel = buildChannel ?? "the build's channel";
    setPending(channel);
    setStatus(`Going back to "${channel}"…`);
    try {
      Updates.setUpdateRequestHeadersOverride(null);
      await loadAndReload(channel, true);
    } catch (error) {
      setStatus(describeError(error));
    } finally {
      setPending(null);
    }
  }, [loadAndReload]);

  return { runningChannel, pending, status, surfTo, resetToBuildChannel };
}
