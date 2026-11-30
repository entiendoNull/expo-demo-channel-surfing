import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { useTheme } from "@/hooks/use-theme";

export default function RootLayout() {
  const { scheme } = useTheme();

  return (
    <ThemeProvider value={scheme === "dark" ? DarkTheme : DefaultTheme}>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="destination/[id]"
          options={{ headerTransparent: true, title: "", headerBackButtonDisplayMode: "minimal" }}
        />
        <Stack.Screen name="updates" options={{ presentation: "modal", title: "App updates" }} />
      </Stack>
    </ThemeProvider>
  );
}
