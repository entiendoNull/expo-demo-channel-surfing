import { Platform } from "react-native";

export const Colors = {
  light: {
    background: "#FFFFFF",
    card: "#F7F7F7",
    text: "#222222",
    textMuted: "#717171",
    border: "#EBEBEB",
    accent: "#FF385C",
    accentSoft: "#FFE8EC",
  },
  dark: {
    background: "#0F0F10",
    card: "#1C1C1E",
    text: "#F5F5F7",
    textMuted: "#A1A1A6",
    border: "#2C2C2E",
    accent: "#FF5A78",
    accentSoft: "#3A1E25",
  },
} as const;

export const FormColors = {
  light: { text: "#000000", textMuted: "#6E6E73", accent: "#007AFF", danger: "#FF3B30" },
  dark: { text: "#FFFFFF", textMuted: "#98989F", accent: "#0A84FF", danger: "#FF453A" },
} as const;

export const MonoFont = Platform.select({
  ios: "ui-monospace",
  android: "monospace",
  default: "ui-monospace, Menlo, monospace",
});

export const Spacing = { xs: 4, sm: 8 } as const;
