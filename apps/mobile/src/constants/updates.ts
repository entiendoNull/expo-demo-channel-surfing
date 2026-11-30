import * as Updates from "expo-updates";

export const canRunUpdateActions = Updates.isEnabled && !__DEV__;
