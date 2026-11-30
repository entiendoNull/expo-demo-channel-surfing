import * as Updates from "expo-updates";
import { useCallback, useEffect, useState } from "react";

type ChannelListState = "loading" | "ready" | "error";

async function fetchChannels(): Promise<string[] | null> {
  try {
    const response = await fetch("/api/previews");
    if (!response.ok) return null;
    const channels: { name: string }[] = await response.json();
    return channels.map(({ name }) => name).sort((a, b) => a.localeCompare(b));
  } catch {
    return null;
  }
}

export function useChannels() {
  const [channels, setChannels] = useState<string[]>([]);
  const [state, setState] = useState<ChannelListState>(Updates.isEnabled ? "loading" : "ready");

  const load = useCallback(async () => {
    setState("loading");
    const result = await fetchChannels();
    if (result) setChannels(result);
    setState(result ? "ready" : "error");
  }, []);

  useEffect(() => {
    if (!Updates.isEnabled) return;
    fetchChannels().then((result) => {
      if (result) setChannels(result);
      setState(result ? "ready" : "error");
    });
  }, []);

  return { channels, state, reload: load };
}
