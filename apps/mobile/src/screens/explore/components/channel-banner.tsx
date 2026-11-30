import { router } from "expo-router";
import { Pressable, StyleSheet } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { buildChannel } from "@/constants/build-channel";
import { useRunningChannel } from "@/hooks/use-running-channel";
import { useTheme } from "@/hooks/use-theme";

export function ChannelBanner() {
  const runningChannel = useRunningChannel();
  const { colors } = useTheme();

  if (!runningChannel || runningChannel === buildChannel) return null;

  return (
    <Pressable
      onPress={() => router.push("/updates")}
      accessibilityRole="button"
      style={[styles.banner, { backgroundColor: colors.accentSoft }]}
    >
      <ThemedText variant="bodyStrong" style={{ color: colors.accent }}>
        Running the &quot;{runningChannel}&quot; channel
      </ThemedText>
      <ThemedText variant="caption" muted>
        This build ships on &quot;{buildChannel}&quot;. Tap to switch back.
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 2,
  },
});
