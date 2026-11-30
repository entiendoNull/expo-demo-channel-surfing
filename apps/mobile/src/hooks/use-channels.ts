import * as Updates from "expo-updates";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner-native";

import { orderChannels } from "@/utils/order-channels";

type ChannelListState = "loading" | "ready" | "error";

async function fetchChannels(): Promise<string[] | null> {
  try {
    const response = await fetch("/api/previews");

    if (!response.ok) {
      return null;
    }

    const channels: { name: string }[] = await response.json();

    return channels.map(({ name }) => name);
  } catch {
    return null;
  }
}

export function useChannels(first?: string) {
  const [fetched, setFetched] = useState<string[]>([]);
  const [state, setState] = useState<ChannelListState>(Updates.isEnabled ? "loading" : "ready");

  const apply = useCallback((result: string[] | null) => {
    if (!result) {
      toast.error("Could not load the channels. Are the dev server and the previews server running?");
      setState("error");
      return;
    }

    setFetched(result);
    setState("ready");
  }, []);

  const reload = useCallback(async () => {
    setState("loading");

    apply(await fetchChannels());
  }, [apply]);

  useEffect(() => {
    if (Updates.isEnabled) {
      fetchChannels().then(apply);
    }
  }, [apply]);

  return { channels: orderChannels(fetched, first), state, reload };
}
