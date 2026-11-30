import { useLocalSearchParams } from "expo-router";

import { DestinationScreen } from "@/screens/destination";

export default function DestinationRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <DestinationScreen id={id} />;
}
