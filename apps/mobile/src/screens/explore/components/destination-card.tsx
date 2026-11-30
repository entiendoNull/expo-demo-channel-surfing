import { Image } from "expo-image";
import { Link } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Pressable, StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import type { Destination } from "@/constants/destinations";
import { useTheme } from "@/hooks/use-theme";

export function DestinationCard({ destination }: { destination: Destination }) {
  const { colors } = useTheme();

  return (
    <Link href={`/destination/${destination.id}`} asChild>
      <Pressable accessibilityRole="button">
        <Image source={destination.image} contentFit="cover" transition={250} style={styles.image} />
        <View style={styles.info}>
          <View style={styles.titleRow}>
            <ThemedText variant="subtitle" numberOfLines={1} style={styles.title}>
              {destination.name}
            </ThemedText>
            <SymbolView name={{ ios: "star.fill", android: "star" }} size={13} tintColor={colors.text} />
            <ThemedText variant="bodyStrong">{destination.rating.toFixed(2)}</ThemedText>
          </View>
          <ThemedText muted numberOfLines={1}>
            {destination.region}, {destination.country}
          </ThemedText>
          <ThemedText muted numberOfLines={1}>
            {destination.tagline}
          </ThemedText>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  image: {
    width: "100%",
    aspectRatio: 1.1,
    borderRadius: 18,
  },
  info: {
    paddingTop: 10,
    gap: 2,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  title: {
    flex: 1,
  },
});
