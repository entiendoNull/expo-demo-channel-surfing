import * as Updates from "expo-updates";
import { useCallback, useState } from "react";

import { notAvailableReasons } from "@/constants/not-available-reasons";
import { describeError } from "@/utils/describe-error";

export function useUpdateActions() {
  const [result, setResult] = useState<string | null>(null);

  const check = useCallback(async () => {
    setResult(null);
    try {
      const checked = await Updates.checkForUpdateAsync();
      if (checked.isRollBackToEmbedded) {
        setResult("The server sent a rollback. Downloading it puts this app back on the bundle built into it.");
      } else if (checked.isAvailable) {
        setResult(`Update ${checked.manifest.id} is available. Download it to run it.`);
      } else {
        setResult(notAvailableReasons[checked.reason] ?? "No update available.");
      }
    } catch (error) {
      setResult(describeError(error));
    }
  }, []);

  const download = useCallback(async () => {
    setResult(null);
    try {
      const fetched = await Updates.fetchUpdateAsync();
      if (fetched.isRollBackToEmbedded) {
        setResult("Rolled back to the embedded bundle. Reload to run it.");
      } else if (fetched.isNew) {
        setResult("Update downloaded. Reload to run it.");
      } else {
        setResult("Nothing new to download. This app already runs the newest update.");
      }
    } catch (error) {
      setResult(describeError(error));
    }
  }, []);

  const reload = useCallback(async () => {
    setResult(null);
    if (Updates.isEmergencyLaunch) {
      setResult("This launch fell back to the embedded bundle, so reload cannot work. Close and reopen the app.");
      return;
    }
    try {
      await Updates.reloadAsync();
    } catch (error) {
      setResult(describeError(error));
    }
  }, []);

  return { result, setResult, check, download, reload };
}
