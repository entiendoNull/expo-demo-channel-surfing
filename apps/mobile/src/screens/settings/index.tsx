import Constants from "expo-constants";
import { router } from "expo-router";
import * as Updates from "expo-updates";
import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ActionRow } from "@/components/action-row";
import { FormScreen } from "@/components/form-screen";
import { FormSection } from "@/components/form-section";
import { InfoRow } from "@/components/info-row";
import { Icons } from "@/constants/icons";
import { runningChannel } from "@/constants/running-channel";
import { orNone } from "@/utils/or-none";

export function SettingsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <FormScreen topInset={Platform.select({ android: insets.top, default: 0 })}>
      <FormSection title="Updates" footer="Switch the update channel this build runs, then go back.">
        <ActionRow
          icon={Icons.updates}
          label="App updates"
          detail={runningChannel}
          onPress={() => router.push("/updates")}
        />
      </FormSection>

      <FormSection
        title="This build"
        footer="A minimal example of EAS Update channel surfing. The travel content is only there so an update has something visible to change."
      >
        <InfoRow label="App version" value={orNone(Constants.expoConfig?.version)} />
        <InfoRow label="Runtime version" value={orNone(Updates.runtimeVersion)} mono />
      </FormSection>
    </FormScreen>
  );
}
