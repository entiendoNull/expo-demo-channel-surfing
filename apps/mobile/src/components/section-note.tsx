import { Text } from "@expo/ui";

import { useTheme } from "@/hooks/use-theme";

export function SectionNote({ children }: { children: string }) {
  const { formColors } = useTheme();
  return <Text textStyle={{ fontSize: 13, color: formColors.textMuted }}>{children}</Text>;
}
