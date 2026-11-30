import Constants from "expo-constants";
import * as Updates from "expo-updates";
import { useState } from "react";
import { StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { toast } from "sonner-native";

import { ActionRow } from "@/components/action-row";
import { FormScreen } from "@/components/form-screen";
import { FormSection } from "@/components/form-section";
import { InfoRow } from "@/components/info-row";
import { StackedRow } from "@/components/stacked-row";
import { ThemedText } from "@/components/themed-text";
import { Icons } from "@/constants/icons";
import { canRunUpdateActions } from "@/constants/updates";
import { useChannelSurf } from "@/hooks/use-channel-surf";
import { useChannels } from "@/hooks/use-channels";
import { useUpdateActions } from "@/hooks/use-update-actions";
import { colors, monoFont, spacing } from "@/theme";
import { describeRuntimePolicy } from "@/utils/describe-runtime-policy";
import { describeSource } from "@/utils/describe-source";
import { formatDate } from "@/utils/format-date";
import { formatManifest } from "@/utils/format-manifest";
import { orNone } from "@/utils/or-none";

function channelDetail(name: string, pending: string | null, runningChannel?: string) {
  if (name === pending) {
    return "Switching…";
  }

  if (name === runningChannel) {
    return "Active";
  }

  return undefined;
}

function channelListDetail(state: "loading" | "ready" | "error") {
  switch (state) {
    case "loading":
      return "Loading…";

    case "error":
      return "Failed";

    default:
      return undefined;
  }
}

function actionsNote() {
  if (canRunUpdateActions) {
    return "Reload restarts onto the newest downloaded update, or onto the current one if nothing is pending.";
  }

  if (!Updates.isEnabled) {
    return "These need expo-updates, which is disabled in this build. It is on in a release build with an update URL and a channel.";
  }

  return "These need a build that runs a real bundle. In a development build the JavaScript comes from the dev server, and expo-updates rejects every call.";
}

export function UpdatesScreen() {
  const insets = useSafeAreaInsets();

  const {
    currentlyRunning,
    availableUpdate,
    downloadedUpdate,
    isUpdateAvailable,
    isUpdatePending,
    isChecking,
    isDownloading,
    isRestarting,
    restartCount,
    checkError,
    downloadError,
    lastCheckForUpdateTimeSinceRestart,
    downloadProgress,
  } = Updates.useUpdates();

  const { runningChannel, pending, surfTo, resetToBuildChannel } = useChannelSurf();
  const { channels, state: channelState, reload: reloadChannels } = useChannels(runningChannel);
  const { check, download, reload } = useUpdateActions();
  const [isManifestOpen, setManifestOpen] = useState(false);

  const busy = isChecking || isDownloading || isRestarting || pending !== null;
  const progressPercent = downloadProgress == null ? null : `${Math.round(downloadProgress * 100)}%`;
  const lastError = checkError?.message ?? downloadError?.message;

  return (
    <FormScreen bottomInset={insets.bottom}>
      <FormSection title="Running now">
        <InfoRow label="Channel" value={orNone(runningChannel)} mono />
        <InfoRow label="Source" value={describeSource(currentlyRunning)} />
        <InfoRow
          label="Runtime version"
          value={orNone(currentlyRunning.runtimeVersion)}
          mono
          infoIcon={Icons.info}
          onInfo={() => toast(describeRuntimePolicy())}
        />
        <InfoRow label="Published" value={formatDate(currentlyRunning.createdAt)} />
        <InfoRow
          label="Launch duration"
          value={
            currentlyRunning.launchDuration == null
              ? "None"
              : `${Math.round(currentlyRunning.launchDuration)} ms`
          }
        />
        <InfoRow label="Reloads since cold start" value={String(restartCount)} />
        <InfoRow label="Emergency launch" value={currentlyRunning.isEmergencyLaunch ? "Yes" : "No"} />
        <StackedRow
          label="Update ID"
          value={orNone(currentlyRunning.updateId)}
          mono
          copyable={Boolean(currentlyRunning.updateId)}
        />
      </FormSection>

      {Updates.isEnabled ? (
        <FormSection
            title="Channels"
            footer="Each pull request publishes to its own pr-<number> channel. Tap one to load its update."
          >
          {channels.map((name) => (
            <ActionRow
              key={name}
              icon={name === runningChannel ? Icons.active : Icons.switch}
              label={name}
              detail={channelDetail(name, pending, runningChannel)}
              disabled={busy || !canRunUpdateActions}
              onPress={() => surfTo(name)}
            />
          ))}
          <ActionRow
            icon={Icons.check}
            label="Refresh the list"
            detail={channelListDetail(channelState)}
            disabled={channelState === "loading"}
            onPress={reloadChannels}
          />
        </FormSection>
      ) : (
        <FormSection
          title="Channels"
          footer="Channel surfing needs a release build with an update URL and a channel. Development builds, Expo Go and web run without expo-updates, so there is nothing to switch."
        />
      )}

      {Updates.isEnabled ? (
        <FormSection>
          <ActionRow
            icon={Icons.reset}
            label="Reset to the build's own channel"
            detail={pending !== null && !channels.includes(pending) ? "Switching…" : undefined}
            disabled={busy || !canRunUpdateActions}
            onPress={resetToBuildChannel}
          />
        </FormSection>
      ) : null}

      <FormSection title="Actions" footer={actionsNote()}>
        <ActionRow
          icon={Icons.check}
          label="Check for an update"
          detail={isChecking ? "Checking…" : undefined}
          disabled={busy || !canRunUpdateActions}
          onPress={check}
        />
        <ActionRow
          icon={Icons.download}
          label="Download the update"
          detail={isDownloading ? (progressPercent ?? "Downloading…") : undefined}
          disabled={busy || !canRunUpdateActions || !isUpdateAvailable || isUpdatePending}
          onPress={download}
        />
        <ActionRow
          icon={Icons.reload}
          label="Reload the app"
          detail={isRestarting ? "Restarting…" : undefined}
          disabled={busy || !canRunUpdateActions}
          onPress={reload}
        />
      </FormSection>

      <FormSection title="Last check" footer="These reset on every cold start. They describe checks made since the app launched.">
        <InfoRow label="Checked at" value={formatDate(lastCheckForUpdateTimeSinceRestart)} />
        <InfoRow label="Update available" value={isUpdateAvailable ? "Yes" : "No"} />
        <InfoRow label="Downloaded and pending" value={isUpdatePending ? "Yes" : "No"} />
        <InfoRow label="Available published" value={formatDate(availableUpdate?.createdAt)} />
        <StackedRow
          label="Available update ID"
          value={orNone(availableUpdate?.updateId)}
          mono
          copyable={Boolean(availableUpdate?.updateId)}
        />
        <StackedRow
          label="Downloaded update ID"
          value={orNone(downloadedUpdate?.updateId)}
          mono
          copyable={Boolean(downloadedUpdate?.updateId)}
        />
        <StackedRow
          label="Last error"
          value={orNone(lastError)}
          color={lastError ? colors.destructive : undefined}
        />
      </FormSection>

      <FormSection title="Configuration">
        <InfoRow label="expo-updates" value={Updates.isEnabled ? "Enabled" : "Disabled"} />
        <InfoRow label="Manual checks" value={canRunUpdateActions ? "Available" : "Unavailable"} />
        <InfoRow label="Checks automatically" value={orNone(Updates.checkAutomatically)} mono />
        <InfoRow label="Serving embedded assets" value={Updates.isUsingEmbeddedAssets ? "Yes" : "No"} />
        <StackedRow
          label="Update URL"
          value={orNone(Constants.expoConfig?.updates?.url)}
          mono
          copyable={Boolean(Constants.expoConfig?.updates?.url)}
        />
      </FormSection>

      <FormSection title="Manifest">
        <ActionRow
          icon={isManifestOpen ? Icons.collapse : Icons.expand}
          label={isManifestOpen ? "Hide raw manifest" : "Show raw manifest"}
          onPress={() => setManifestOpen(!isManifestOpen)}
        />

        {isManifestOpen ? (
          <ThemedText variant="caption" style={styles.manifest}>
            {formatManifest(currentlyRunning.manifest)}
          </ThemedText>
        ) : null}
      </FormSection>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  manifest: {
    fontFamily: monoFont,
    padding: spacing.md,
  },
});
