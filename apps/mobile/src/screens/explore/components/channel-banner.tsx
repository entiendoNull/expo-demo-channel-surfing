import { router } from "expo-router";
import { StyleSheet } from "react-native";
import { Pressable } from "react-native-gesture-handler";

import { ThemedText } from "@/components/themed-text";
import { runningChannel } from "@/constants/running-channel";
import { radius, spacing, useBrandColors } from "@/theme";

export function ChannelBanner() {
  const brand = useBrandColors();

  if (!runningChannel) return null;

  return (
    <Pressable
      onPress={() => router.push("/updates")}
      accessibilityRole="button"
      style={({ pressed }) => [styles.banner, { backgroundColor: brand.accentSoft, opacity: pressed ? 0.7 : 1 }]}
    >
      <ThemedText variant="subheadStrong" style={{ color: brand.accent }}>
        Running the &quot;{runningChannel}&quot; channel
      </ThemedText>
      <ThemedText variant="footnote">Tap to switch to another channel.</ThemedText>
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
