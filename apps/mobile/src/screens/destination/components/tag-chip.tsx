import { StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { colors, radius, spacing } from "@/theme";

export function TagChip({ label }: { label: string }) {
  return (
    <View style={styles.chip}>
      <ThemedText variant="footnote">{label}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.separator,
    backgroundColor: colors.secondaryBackground,
  },
});
