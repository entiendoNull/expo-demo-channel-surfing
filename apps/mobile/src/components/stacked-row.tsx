import { StyleSheet, View, type ColorValue } from "react-native";
import { Pressable } from "react-native-gesture-handler";

import { useCopy } from "@/hooks/use-copy";
import { colors, monoFont, rowHeight, spacing } from "@/theme";

import { ThemedText } from "./themed-text";

type StackedRowProps = {
  label: string;
  value: string;
  mono?: boolean;
  color?: ColorValue;
  copyable?: boolean;
};

export function StackedRow({ label, value, mono, color, copyable }: StackedRowProps) {
  const { copied, copy } = useCopy();

  return (
    <Pressable
      accessibilityRole={copyable ? "button" : undefined}
      disabled={!copyable}
      onPress={() => copy(value)}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.header}>
        <ThemedText variant="body" numberOfLines={1} style={styles.label}>
          {label}
        </ThemedText>

        {copyable ? (
          <ThemedText variant="footnote" style={styles.copy}>
            {copied ? "Copied" : "Copy"}
          </ThemedText>
        ) : null}
      </View>

      <ThemedText
        variant="footnote"
        numberOfLines={1}
        style={[mono && styles.mono, color ? { color } : null]}
      >
        {value}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: rowHeight,
    justifyContent: "center",
    gap: spacing.xxs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  pressed: {
    backgroundColor: colors.cellPressed,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  label: {
    flex: 1,
  },
  copy: {
    color: colors.tint,
  },
  mono: {
    fontFamily: monoFont,
  },
});
