import { useColorScheme } from "react-native";

import { Colors, FormColors } from "@/constants/theme";

export function useTheme() {
  const scheme = useColorScheme() === "dark" ? "dark" : "light";
  return { scheme, colors: Colors[scheme], formColors: FormColors[scheme] } as const;
}
