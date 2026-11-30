export function getChannelOverride(channel: string | undefined, buildChannel?: string) {
  return channel && channel !== buildChannel ? { "expo-channel-name": channel } : null;
}
