import { Icon } from "@expo/ui";

export const Icons = {
  check: Icon.select({
    ios: "arrow.triangle.2.circlepath",
    android: require("@expo/material-symbols/refresh.xml"),
  }),
  download: Icon.select({
    ios: "arrow.down.circle",
    android: require("@expo/material-symbols/download.xml"),
  }),
  reload: Icon.select({
    ios: "arrow.counterclockwise.circle",
    android: require("@expo/material-symbols/restart_alt.xml"),
  }),
  info: Icon.select({
    ios: "info.circle",
    android: require("@expo/material-symbols/info.xml"),
  }),
  active: Icon.select({
    ios: "checkmark.circle.fill",
    android: require("@expo/material-symbols/check_circle.xml"),
  }),
  switch: Icon.select({
    ios: "arrow.triangle.2.circlepath",
    android: require("@expo/material-symbols/sync.xml"),
  }),
  reset: Icon.select({
    ios: "arrow.uturn.backward",
    android: require("@expo/material-symbols/history.xml"),
  }),
  updates: Icon.select({
    ios: "antenna.radiowaves.left.and.right",
    android: require("@expo/material-symbols/settings_input_antenna.xml"),
  }),
};
