import { Text } from "@expo/ui";

import { type } from "@/theme";

export function SectionNote({ children }: { children: string }) {
  return <Text textStyle={type.footnote}>{children}</Text>;
}
