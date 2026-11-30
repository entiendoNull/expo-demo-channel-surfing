import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { SymbolView } from "expo-symbols";
import { ScrollView, StyleSheet, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { getDestination } from "@/constants/destinations";
import { useTheme } from "@/hooks/use-theme";

import { TagChip } from "./components/tag-chip";

export function DestinationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const destination = getDestination(id);
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const { colors } = useTheme();

  if (!destination) {
    return (
      <View style={[styles.missing, { backgroundColor: colors.background }]}>
        <ThemedText variant="title">Destination not found</ThemedText>
      </View>
    );
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
      contentInsetAdjustmentBehavior="never"
    >
      <Image
        source={destination.image}
        contentFit="cover"
        transition={150}
        style={{ width: "100%", height: Math.round(height * 0.5) }}
      />
      <View style={styles.body}>
        <ThemedText variant="title">{destination.name}</ThemedText>
        <ThemedText variant="subtitle" muted>
          {destination.region}, {destination.country}
        </ThemedText>
        <View style={styles.metaRow}>
          <SymbolView name={{ ios: "star.fill", android: "star" }} size={15} tintColor={colors.text} />
          <ThemedText variant="bodyStrong">{destination.rating.toFixed(2)}</ThemedText>
          <ThemedText muted>· {destination.reviews.toLocaleString()} reviews</ThemedText>
        </View>
        <ThemedText muted>
          Best time to visit: {destination.bestTime}, {destination.idealTrip}
        </ThemedText>
        <View style={styles.tags}>
          {destination.traits.map((trait) => (
            <TagChip key={trait} label={trait} />
          ))}
        </View>
        <ThemedText muted>{destination.description}</ThemedText>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  missing: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 10,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
});
