import { Color } from "expo-router";
import { Platform, useColorScheme } from "react-native";

export const colors = {
  label: Platform.select({
    ios: Color.ios.label,
    android: Color.android.dynamic.onSurface,
    default: "#000000",
  })!,
  secondaryLabel: Platform.select({
    ios: Color.ios.secondaryLabel,
    android: Color.android.dynamic.onSurfaceVariant,
    default: "#3C3C43",
  })!,
  separator: Platform.select({
    ios: Color.ios.separator,
    android: Color.android.dynamic.outlineVariant,
    default: "#C6C6C8",
  })!,
  systemBackground: Platform.select({
    ios: Color.ios.systemBackground,
    android: Color.android.dynamic.surface,
    default: "#FFFFFF",
  })!,
  secondaryBackground: Platform.select({
    ios: Color.ios.secondarySystemBackground,
    android: Color.android.dynamic.surfaceContainer,
    default: "#F2F2F7",
  })!,
  groupedBackground: Platform.select({
    ios: Color.ios.systemGroupedBackground,
    android: Color.android.dynamic.surfaceContainer,
    default: "#F2F2F7",
  })!,
  cellBackground: Platform.select({
    ios: Color.ios.secondarySystemGroupedBackground,
    android: Color.android.dynamic.surfaceContainerLowest,
    default: "#FFFFFF",
  })!,
  cellPressed: Platform.select({
    ios: Color.ios.systemGray5,
    android: Color.android.dynamic.surfaceContainerHighest,
    default: "#E5E5EA",
  })!,
  tint: Platform.select({
    ios: Color.ios.systemBlue,
    android: Color.android.dynamic.primary,
    default: "#007AFF",
  })!,
  destructive: Platform.select({
    ios: Color.ios.systemRed,
    android: Color.android.dynamic.error,
    default: "#FF3B30",
  })!,
};

const brandPalette = {
  light: { accent: "#FF385C", accentSoft: "#FFE8EC" },
  dark: { accent: "#FF5A78", accentSoft: "#3A1E25" },
} as const;

export function useBrandColors() {
  const scheme = useColorScheme();
  return brandPalette[scheme === "dark" ? "dark" : "light"];
}

export const reloadScreenColors = {
  light: "#F2F2F7",
  dark: "#000000",
} as const;
