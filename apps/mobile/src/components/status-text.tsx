import { Text } from "@expo/ui";

import { useTheme } from "@/hooks/use-theme";

export function StatusText({ children }: { children: string }) {
  const { formColors } = useTheme();
  return <Text textStyle={{ fontSize: 14, color: formColors.textMuted }}>{children}</Text>;
}
