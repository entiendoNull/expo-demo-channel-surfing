import Constants from "expo-constants";

export const buildChannel: string | undefined =
  Constants.expoConfig?.updates?.requestHeaders?.["expo-channel-name"];
