import type * as Updates from "expo-updates";

export function formatManifest(manifest?: Partial<Updates.Manifest>) {
  if (!manifest || Object.keys(manifest).length === 0) {
    return __DEV__
      ? "No manifest. This JavaScript came from the dev server, not from an update."
      : "No manifest. expo-updates is disabled in this build.";
  }
  return JSON.stringify(manifest, null, 2);
}
