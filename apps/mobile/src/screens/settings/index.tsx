import { FieldGroup } from "@expo/ui";
import Constants from "expo-constants";
import { router } from "expo-router";
import * as Updates from "expo-updates";
import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ActionRow } from "@/components/action-row";
import { FormScreen } from "@/components/form-screen";
import { InfoRow } from "@/components/info-row";
import { SectionNote } from "@/components/section-note";
import { buildChannel } from "@/constants/build-channel";
import { Icons } from "@/constants/icons";
import { useRunningChannel } from "@/hooks/use-running-channel";
import { orNone } from "@/utils/or-none";

export function SettingsScreen() {
  const runningChannel = useRunningChannel();
  const insets = useSafeAreaInsets();

  return (
    <FormScreen topInset={Platform.select({ android: insets.top, default: 0 })}>
      <FieldGroup.Section title="Updates">
        <ActionRow
          icon={Icons.updates}
          label="App updates"
          detail={runningChannel}
          onPress={() => router.push("/updates")}
        />
        <FieldGroup.SectionFooter>
          <SectionNote>Switch the update channel this build runs, then go back.</SectionNote>
        </FieldGroup.SectionFooter>
      </FieldGroup.Section>

      <FieldGroup.Section title="This build">
        <InfoRow label="App version" value={orNone(Constants.expoConfig?.version)} />
        <InfoRow label="Build channel" value={orNone(buildChannel)} mono />
        <InfoRow label="Runtime version" value={orNone(Updates.runtimeVersion)} mono />
        <FieldGroup.SectionFooter>
          <SectionNote>
            A minimal example of EAS Update channel surfing. The travel content is only there so
            an update has something visible to change.
          </SectionNote>
        </FieldGroup.SectionFooter>
      </FieldGroup.Section>
    </FormScreen>
  );
}
