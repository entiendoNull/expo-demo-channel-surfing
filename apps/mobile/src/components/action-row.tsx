import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { StyleSheet } from "react-native";
import { Pressable } from "react-native-gesture-handler";

import { colors, iconSize, rowHeight, spacing } from "@/theme";

import { ThemedText } from "./themed-text";

type ActionRowProps = {
  icon?: SymbolViewProps["name"];
  label: string;
  detail?: string;
  disabled?: boolean;
  onPress: () => void;
};

export function ActionRow({ icon, label, detail, disabled, onPress }: ActionRowProps) {
  const color = disabled ? colors.secondaryLabel : colors.tint;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={detail ? `${label}, ${detail}` : label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {icon ? <SymbolView name={icon} size={iconSize.md} tintColor={color} /> : null}

      <ThemedText variant="body" numberOfLines={1} style={[styles.label, { color }]}>
        {label}
      </ThemedText>

      {detail ? (
        <ThemedText variant="subhead" numberOfLines={1}>
          {detail}
        </ThemedText>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: rowHeight,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  pressed: {
    backgroundColor: colors.cellPressed,
  },
  label: {
    flex: 1,
  },
});
