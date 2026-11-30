import { StyleSheet, Text, type TextProps } from "react-native";

import { useTheme } from "@/hooks/use-theme";

type ThemedTextProps = TextProps & {
  variant?: keyof typeof variantStyles;
  muted?: boolean;
};

export function ThemedText({ variant = "body", muted, style, ...rest }: ThemedTextProps) {
  const { colors } = useTheme();
  const color = muted ? colors.textMuted : colors.text;
  return <Text style={[variantStyles[variant], { color }, style]} {...rest} />;
}

const variantStyles = StyleSheet.create({
  largeTitle: { fontSize: 34, fontWeight: "800", letterSpacing: -0.5 },
  title: { fontSize: 24, fontWeight: "700", letterSpacing: -0.3 },
  subtitle: { fontSize: 17, fontWeight: "600" },
  body: { fontSize: 15, lineHeight: 22 },
  bodyStrong: { fontSize: 15, fontWeight: "600" },
  caption: { fontSize: 13 },
});
