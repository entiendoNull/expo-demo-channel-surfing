import { router } from "expo-router";
import { StyleSheet } from "react-native";
import { Pressable } from "react-native-gesture-handler";

import { ThemedText } from "@/components/themed-text";
import { buildChannel } from "@/constants/build-channel";
import { useRunningChannel } from "@/hooks/use-running-channel";
import { radius, spacing, useBrandColors } from "@/theme";

export function ChannelBanner() {
  const runningChannel = useRunningChannel();
  const brand = useBrandColors();

  if (!runningChannel || runningChannel === buildChannel) return null;

  return (
    <Pressable
      onPress={() => router.push("/updates")}
      accessibilityRole="button"
      style={({ pressed }) => [styles.banner, { backgroundColor: brand.accentSoft, opacity: pressed ? 0.7 : 1 }]}
    >
      <ThemedText variant="subheadStrong" style={{ color: brand.accent }}>
        Running the &quot;{runningChannel}&quot; channel
      </ThemedText>
      <ThemedText variant="footnote">
        This build ships on &quot;{buildChannel}&quot;. Tap to switch back.
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    borderRadius: radius.md,
    borderCurve: "continuous",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.xxs,
  },
});
