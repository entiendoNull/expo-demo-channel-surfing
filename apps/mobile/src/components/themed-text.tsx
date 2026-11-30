import { Text, type TextProps } from "react-native";

import { type } from "@/theme";

type ThemedTextProps = TextProps & {
  variant?: keyof typeof type;
};

export function ThemedText({ variant = "body", style, ...rest }: ThemedTextProps) {
  return <Text style={[type[variant], style]} {...rest} />;
}
