import * as Updates from "expo-updates";
import { useCallback, useState } from "react";
import { toast } from "sonner-native";

import { runningChannel } from "@/constants/running-channel";
import { describeError } from "@/utils/describe-error";
import { describeNotAvailable } from "@/utils/describe-not-available";
import { reloadApp } from "@/utils/reload-app";

export function useChannelSurf() {
  const [pending, setPending] = useState<string | null>(null);

  const restoreRunningChannel = useCallback(() => {
    const override = runningChannel ? { "expo-channel-name": runningChannel } : null;

    Updates.setUpdateRequestHeadersOverride(override);
  }, []);

  const loadAndReload = useCallback(
    async (reloadWithoutUpdate: boolean) => {
      const check = await Updates.checkForUpdateAsync();

      if (!check.isAvailable && !reloadWithoutUpdate) {
        restoreRunningChannel();

        const reason = describeNotAvailable(check.reason);
        toast(`${reason} The app stays on "${runningChannel ?? "its build"}".`);
        return;
      }

      if (check.isAvailable) {
        await Updates.fetchUpdateAsync();
      }

      if (Updates.isEmergencyLaunch) {
        toast("Close and reopen the app to finish.");
        return;
      }

      await reloadApp();
    },
    [restoreRunningChannel],
  );

  const surfTo = useCallback(
    async (channel: string) => {
      setPending(channel);

      try {
        Updates.setUpdateRequestHeadersOverride({ "expo-channel-name": channel });
        await loadAndReload(false);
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
    setPending("the build's own channel");

    try {
      Updates.setUpdateRequestHeadersOverride(null);
      await loadAndReload(true);
    } catch (error) {
      toast.error(describeError(error));
    } finally {
      setPending(null);
    }
  }, [loadAndReload]);

  return { runningChannel, pending, surfTo, resetToBuildChannel };
}
