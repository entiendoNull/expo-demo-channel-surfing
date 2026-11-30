import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { SymbolView } from "expo-symbols";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { getDestination } from "@/constants/destinations";
import { colors, iconSize, motion, spacing } from "@/theme";

import { TagChip } from "./components/tag-chip";

export function DestinationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const destination = getDestination(id);
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();

  if (!destination) {
    return (
      <View style={styles.missing}>
        <ThemedText variant="title">Destination not found</ThemedText>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xl }}
      contentInsetAdjustmentBehavior="never"
    >
      <Image
        source={destination.image}
        contentFit="cover"
        transition={motion.fast}
        style={{ width: "100%", height: Math.round(height * 0.5) }}
      />
      <View style={styles.body}>
        <View style={styles.heading}>
          <ThemedText variant="title">{destination.name}</ThemedText>
          <ThemedText variant="subhead">
            {destination.region}, {destination.country}
          </ThemedText>
        </View>
        <View style={styles.metaRow}>
          <SymbolView name={{ ios: "star.fill", android: "star" }} size={iconSize.sm} tintColor={colors.label} />
          <ThemedText variant="subheadStrong">{destination.rating.toFixed(2)}</ThemedText>
          <ThemedText variant="subhead">· {destination.reviews.toLocaleString()} reviews</ThemedText>
        </View>
        <ThemedText variant="subhead">
          Best time to visit: {destination.bestTime}, {destination.idealTrip}
        </ThemedText>
        <View style={styles.tags}>
          {destination.traits.map((trait) => (
            <TagChip key={trait} label={trait} />
          ))}
        </View>
        <ThemedText variant="body">{destination.description}</ThemedText>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.systemBackground,
  },
  missing: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.systemBackground,
  },
  body: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    gap: spacing.md,
  },
  heading: {
    gap: spacing.xs,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
});
