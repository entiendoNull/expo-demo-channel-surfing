import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { StyleSheet, View } from "react-native";
import { Pressable } from "react-native-gesture-handler";

import { colors, iconSize, monoFont, rowHeight, spacing } from "@/theme";

import { ThemedText } from "./themed-text";

type InfoRowProps = {
  label: string;
  value: string;
  mono?: boolean;
  infoIcon?: SymbolViewProps["name"];
  onInfo?: () => void;
};

export function InfoRow({ label, value, mono, infoIcon, onInfo }: InfoRowProps) {
  return (
    <View style={styles.row}>
      <ThemedText variant="body" numberOfLines={1}>
        {label}
      </ThemedText>

      {onInfo && infoIcon ? (
        <Pressable accessibilityRole="button" accessibilityLabel="Info" hitSlop={spacing.sm} onPress={onInfo}>
          <SymbolView name={infoIcon} size={iconSize.sm} tintColor={colors.tint} />
        </Pressable>
      ) : null}

      <ThemedText variant="body" numberOfLines={1} style={[styles.value, mono && styles.mono]}>
        {value}
      </ThemedText>
    </View>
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
  value: {
    flex: 1,
    textAlign: "right",
    color: colors.secondaryLabel,
  },
  mono: {
    fontFamily: monoFont,
  },
});
