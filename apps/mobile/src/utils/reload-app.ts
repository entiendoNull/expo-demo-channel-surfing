import * as Updates from "expo-updates";
import { Appearance } from "react-native";

import { reloadScreenColors } from "@/theme";

export async function reloadApp() {
  const scheme = Appearance.getColorScheme() === "dark" ? "dark" : "light";

  await Updates.reloadAsync({
    reloadScreenOptions: {
      backgroundColor: reloadScreenColors[scheme],
      spinner: { enabled: true, size: "large" },
      fade: true,
    },
  });
}
