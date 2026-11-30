import type * as Updates from "expo-updates";

export function formatManifest(manifest?: Partial<Updates.Manifest>) {
  const isEmpty = !manifest || Object.keys(manifest).length === 0;

  if (isEmpty && __DEV__) {
    return "No manifest. This JavaScript came from the dev server, not from an update.";
  }

  if (isEmpty) {
    return "No manifest. expo-updates is disabled in this build.";
  }

  return JSON.stringify(manifest, null, 2);
}
