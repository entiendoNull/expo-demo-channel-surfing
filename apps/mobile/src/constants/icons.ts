import type { SymbolViewProps } from "expo-symbols";

type IconName = SymbolViewProps["name"];

export const Icons = {
  check: { ios: "arrow.triangle.2.circlepath", android: "refresh" },
  download: { ios: "arrow.down.circle", android: "download" },
  reload: { ios: "arrow.counterclockwise.circle", android: "restart_alt" },
  info: { ios: "info.circle", android: "info" },
  active: { ios: "checkmark.circle.fill", android: "check_circle" },
  switch: { ios: "arrow.triangle.2.circlepath", android: "sync" },
  reset: { ios: "arrow.uturn.backward", android: "history" },
  updates: { ios: "antenna.radiowaves.left.and.right", android: "settings_input_antenna" },
  expand: { ios: "chevron.down", android: "expand_more" },
  collapse: { ios: "chevron.up", android: "expand_less" },
} satisfies Record<string, IconName>;
