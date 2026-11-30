import * as Updates from "expo-updates";
import { useCallback } from "react";
import { toast } from "sonner-native";

import { describeError } from "@/utils/describe-error";
import { describeNotAvailable } from "@/utils/describe-not-available";
import { reloadApp } from "@/utils/reload-app";

export function useUpdateActions() {
  const check = useCallback(async () => {
    try {
      const checked = await Updates.checkForUpdateAsync();

      if (checked.isRollBackToEmbedded) {
        toast("The server sent a rollback. Downloading it puts this app back on the bundle built into it.");
        return;
      }

      if (checked.isAvailable) {
        toast(`Update ${checked.manifest.id} is available. Download it to run it.`);
        return;
      }

      toast(describeNotAvailable(checked.reason));
    } catch (error) {
      toast.error(describeError(error));
    }
  }, []);

  const download = useCallback(async () => {
    try {
      const fetched = await Updates.fetchUpdateAsync();

      if (fetched.isRollBackToEmbedded) {
        toast("Rolled back to the embedded bundle. Reload to run it.");
        return;
      }

      if (fetched.isNew) {
        toast("Update downloaded. Reload to run it.");
        return;
      }

      toast("Nothing new to download. This app already runs the newest update.");
    } catch (error) {
      toast.error(describeError(error));
    }
  }, []);

  const reload = useCallback(async () => {
    if (Updates.isEmergencyLaunch) {
      toast("This launch fell back to the embedded bundle, so reload cannot work. Close and reopen the app.");
      return;
    }

    try {
      await reloadApp();
    } catch (error) {
      toast.error(describeError(error));
    }
  }, []);

  return { check, download, reload };
}
