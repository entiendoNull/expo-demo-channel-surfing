import { Collapsible, FieldGroup, Text } from "@expo/ui";
import Constants from "expo-constants";
import * as Updates from "expo-updates";
import { useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ActionRow } from "@/components/action-row";
import { FormScreen } from "@/components/form-screen";
import { InfoRow } from "@/components/info-row";
import { SectionNote } from "@/components/section-note";
import { StackedRow } from "@/components/stacked-row";
import { StatusText } from "@/components/status-text";
import { buildChannel } from "@/constants/build-channel";
import { Icons } from "@/constants/icons";
import { MonoFont } from "@/constants/theme";
import { canRunUpdateActions } from "@/constants/updates";
import { useChannelSurf } from "@/hooks/use-channel-surf";
import { useChannels } from "@/hooks/use-channels";
import { useTheme } from "@/hooks/use-theme";
import { useUpdateActions } from "@/hooks/use-update-actions";
import { describeRuntimePolicy } from "@/utils/describe-runtime-policy";
import { describeSource } from "@/utils/describe-source";
import { describeUpdateStatus } from "@/utils/describe-update-status";
import { formatDate } from "@/utils/format-date";
import { formatManifest } from "@/utils/format-manifest";
import { orNone } from "@/utils/or-none";

function channelDetail(name: string, pending: string | null, runningChannel?: string) {
  if (name === pending) return "Switching…";
  if (name === runningChannel) return "Active";
  return undefined;
}

function channelListNote(state: "loading" | "ready" | "error", count: number) {
  if (state === "loading") return "Loading the channels of this project…";
  if (state === "error") return "Could not load the channels. Are the dev server and the previews server running?";
  if (count === 0) return "This project has no channels yet.";
  return "Each pull request publishes to its own pr-<number> channel. Tap one to load its update.";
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
  const { formColors } = useTheme();
  const {
    currentlyRunning,
    availableUpdate,
    downloadedUpdate,
    isUpdateAvailable,
    isUpdatePending,
    isChecking,
    isDownloading,
    isRestarting,
    isStartupProcedureRunning,
    restartCount,
    checkError,
    downloadError,
    lastCheckForUpdateTimeSinceRestart,
    downloadProgress,
  } = Updates.useUpdates();
  const { channels, state: channelState, reload: reloadChannels } = useChannels();
  const { runningChannel, pending, status, surfTo, resetToBuildChannel } = useChannelSurf();
  const { result, setResult, check, download, reload } = useUpdateActions();
  const [isManifestOpen, setManifestOpen] = useState(false);

  const busy = isChecking || isDownloading || isRestarting || pending !== null;
  const progressPercent = downloadProgress == null ? null : `${Math.round(downloadProgress * 100)}%`;

  return (
    <FormScreen bottomInset={insets.bottom}>
      <FieldGroup.Section>
        <StatusText>
          {describeUpdateStatus({
            isChecking,
            isDownloading,
            isRestarting,
            isStartupProcedureRunning,
            isUpdateAvailable,
            isUpdatePending,
            isEmergencyLaunch: currentlyRunning.isEmergencyLaunch,
            progressPercent,
          })}
        </StatusText>
      </FieldGroup.Section>

      <FieldGroup.Section title="Running now">
        <InfoRow label="Channel" value={orNone(runningChannel)} mono />
        <InfoRow label="Build channel" value={orNone(buildChannel)} mono />
        <InfoRow label="Source" value={describeSource(currentlyRunning)} />
        <InfoRow
          label="Runtime version"
          value={orNone(currentlyRunning.runtimeVersion)}
          mono
          infoIcon={Icons.info}
          onInfo={() => setResult(describeRuntimePolicy())}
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
        <StackedRow
          label="Update ID"
          value={orNone(currentlyRunning.updateId)}
          mono
          copyable={Boolean(currentlyRunning.updateId)}
        />
        {currentlyRunning.isEmergencyLaunch ? (
          <StackedRow
            label="Emergency launch"
            value={
              currentlyRunning.emergencyLaunchReason ??
              "The newest update failed to launch, so the embedded bundle runs instead."
            }
            color={formColors.danger}
          />
        ) : null}
      </FieldGroup.Section>

      {Updates.isEnabled ? (
        <FieldGroup.Section title="Channels">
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
            detail={channelState === "loading" ? "Loading…" : undefined}
            disabled={channelState === "loading"}
            onPress={reloadChannels}
          />
          <FieldGroup.SectionFooter>
            <SectionNote>{channelListNote(channelState, channels.length)}</SectionNote>
          </FieldGroup.SectionFooter>
        </FieldGroup.Section>
      ) : (
        <FieldGroup.Section title="Channels">
          <FieldGroup.SectionFooter>
            <SectionNote>
              Channel surfing needs a release build with an update URL and a channel. Development
              builds, Expo Go and web run without expo-updates, so there is nothing to switch.
            </SectionNote>
          </FieldGroup.SectionFooter>
        </FieldGroup.Section>
      )}

      {Updates.isEnabled ? (
        <FieldGroup.Section>
          <ActionRow
            icon={Icons.reset}
            label="Reset to the build's own channel"
            detail={pending !== null && !channels.includes(pending) ? "Switching…" : undefined}
            disabled={busy || !canRunUpdateActions}
            onPress={resetToBuildChannel}
          />
          {status ? <StatusText>{status}</StatusText> : null}
        </FieldGroup.Section>
      ) : null}

      <FieldGroup.Section title="Actions">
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
        {result ? <StatusText>{result}</StatusText> : null}
        <FieldGroup.SectionFooter>
          <SectionNote>{actionsNote()}</SectionNote>
        </FieldGroup.SectionFooter>
      </FieldGroup.Section>

      <FieldGroup.Section title="Last check">
        <InfoRow label="Checked at" value={formatDate(lastCheckForUpdateTimeSinceRestart)} />
        <InfoRow label="Update available" value={isUpdateAvailable ? "Yes" : "No"} />
        <InfoRow label="Downloaded and pending" value={isUpdatePending ? "Yes" : "No"} />
        {availableUpdate ? (
          <>
            <InfoRow label="Available published" value={formatDate(availableUpdate.createdAt)} />
            <StackedRow
              label="Available update ID"
              value={availableUpdate.updateId ?? "Rollback to embedded"}
              mono
              copyable={Boolean(availableUpdate.updateId)}
            />
          </>
        ) : null}
        {downloadedUpdate ? (
          <StackedRow
            label="Downloaded update ID"
            value={downloadedUpdate.updateId ?? "Rollback to embedded"}
            mono
            copyable={Boolean(downloadedUpdate.updateId)}
          />
        ) : null}
        {checkError ? (
          <StackedRow label="Check error" value={checkError.message} color={formColors.danger} />
        ) : null}
        {downloadError ? (
          <StackedRow label="Download error" value={downloadError.message} color={formColors.danger} />
        ) : null}
        <FieldGroup.SectionFooter>
          <SectionNote>These reset on every cold start. They describe checks made since the app launched.</SectionNote>
        </FieldGroup.SectionFooter>
      </FieldGroup.Section>

      <FieldGroup.Section title="Configuration">
        <InfoRow label="expo-updates" value={Updates.isEnabled ? "Enabled" : "Disabled"} />
        <InfoRow
          label="Manual checks"
          value={canRunUpdateActions ? "Available" : "Unavailable"}
        />
        <InfoRow label="Checks automatically" value={orNone(Updates.checkAutomatically)} mono />
        <InfoRow label="Serving embedded assets" value={Updates.isUsingEmbeddedAssets ? "Yes" : "No"} />
        <StackedRow
          label="Update URL"
          value={orNone(Constants.expoConfig?.updates?.url)}
          mono
          copyable={Boolean(Constants.expoConfig?.updates?.url)}
        />
      </FieldGroup.Section>

      <FieldGroup.Section title="Manifest">
        <Collapsible
          isOpen={isManifestOpen}
          onOpenChange={setManifestOpen}
          label={isManifestOpen ? "Hide raw manifest" : "Show raw manifest"}
          labelStyle={{ fontSize: 17, color: formColors.accent }}
        >
          <Text textStyle={{ fontSize: 12, fontFamily: MonoFont, color: formColors.textMuted }}>
            {formatManifest(currentlyRunning.manifest)}
          </Text>
        </Collapsible>
      </FieldGroup.Section>
    </FormScreen>
  );
}
