import * as Updates from "expo-updates";
import { useCallback } from "react";
import { toast } from "sonner-native";

import { notAvailableReasons } from "@/constants/not-available-reasons";
import { describeError } from "@/utils/describe-error";

export function useUpdateActions() {

  const check = useCallback(async () => {
    try {
      const checked = await Updates.checkForUpdateAsync();
      if (checked.isRollBackToEmbedded) {
        toast("The server sent a rollback. Downloading it puts this app back on the bundle built into it.");
      } else if (checked.isAvailable) {
        toast(`Update ${checked.manifest.id} is available. Download it to run it.`);
      } else {
        toast(notAvailableReasons[checked.reason] ?? "No update available.");
      }
    } catch (error) {
      toast.error(describeError(error));
    }
  }, []);

  const download = useCallback(async () => {
    try {
      const fetched = await Updates.fetchUpdateAsync();
      if (fetched.isRollBackToEmbedded) {
        toast("Rolled back to the embedded bundle. Reload to run it.");
      } else if (fetched.isNew) {
        toast("Update downloaded. Reload to run it.");
      } else {
        toast("Nothing new to download. This app already runs the newest update.");
      }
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
      await Updates.reloadAsync();
    } catch (error) {
      toast.error(describeError(error));
    }
  }, []);

  return { check, download, reload };
}
