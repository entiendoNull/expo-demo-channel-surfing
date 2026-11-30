import * as Updates from "expo-updates";
import { useCallback, useState } from "react";
import { toast } from "sonner-native";

import { notAvailableReasons } from "@/constants/not-available-reasons";
import { runningChannel } from "@/constants/running-channel";
import { describeError } from "@/utils/describe-error";

export function useChannelSurf() {
  const [pending, setPending] = useState<string | null>(null);

  const restoreRunningChannel = useCallback(() => {
    Updates.setUpdateRequestHeadersOverride(runningChannel ? { "expo-channel-name": runningChannel } : null);
  }, []);

  const loadAndReload = useCallback(
    async (channel: string, reloadWithoutUpdate: boolean) => {
      const check = await Updates.checkForUpdateAsync();
      if (!check.isAvailable && !reloadWithoutUpdate) {
        restoreRunningChannel();
        toast(
          `${check.reason ? notAvailableReasons[check.reason] : "No update to load."} The app stays on "${runningChannel ?? "its build"}".`,
        );
        return;
      }
      if (check.isAvailable) {
        await Updates.fetchUpdateAsync();
      }
      if (Updates.isEmergencyLaunch) {
        toast("Close and reopen the app to finish.");
        return;
      }
      await Updates.reloadAsync();
    },
    [restoreRunningChannel],
  );

  const surfTo = useCallback(
    async (channel: string) => {
      setPending(channel);
      try {
        Updates.setUpdateRequestHeadersOverride({ "expo-channel-name": channel });
        await loadAndReload(channel, false);
      } catch (error) {
        restoreRunningChannel();
        toast.error(describeError(error));
      } finally {
        setPending(null);
      }
    },
    [loadAndReload, restoreRunningChannel],
  );

  const resetToBuildChannel = useCallback(async () => {
    const channel = "the build's own channel";
    setPending(channel);
    try {
      Updates.setUpdateRequestHeadersOverride(null);
      await loadAndReload(channel, true);
    } catch (error) {
      toast.error(describeError(error));
    } finally {
      setPending(null);
    }
  }, [loadAndReload]);

  return { runningChannel, pending, surfTo, resetToBuildChannel };
}
