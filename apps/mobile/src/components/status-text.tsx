import { Text } from "@expo/ui";

import { type } from "@/theme";

export function StatusText({ children }: { children: string }) {
  return <Text textStyle={type.subhead}>{children}</Text>;
}
