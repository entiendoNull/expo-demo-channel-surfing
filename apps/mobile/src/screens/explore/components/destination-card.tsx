import { Image } from "expo-image";
import { Link } from "expo-router";
import { SymbolView } from "expo-symbols";
import { StyleSheet, View } from "react-native";
import { Pressable } from "react-native-gesture-handler";

import { ThemedText } from "@/components/themed-text";
import type { Destination } from "@/constants/destinations";
import { colors, iconSize, motion, radius, spacing } from "@/theme";

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <Link href={`/destination/${destination.id}`} asChild>
      <Pressable accessibilityRole="button" style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
        <Image source={destination.image} contentFit="cover" transition={motion.base} style={styles.image} />
        <View style={styles.info}>
          <View style={styles.titleRow}>
            <ThemedText variant="headline" numberOfLines={1} style={styles.title}>
              {destination.name}
            </ThemedText>
            <SymbolView name={{ ios: "star.fill", android: "star" }} size={iconSize.sm} tintColor={colors.label} />
            <ThemedText variant="subheadStrong">{destination.rating.toFixed(2)}</ThemedText>
          </View>
          <ThemedText variant="subhead" numberOfLines={1}>
            {destination.region}, {destination.country}
          </ThemedText>
          <ThemedText variant="subhead" numberOfLines={1}>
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
    borderRadius: radius.lg,
    borderCurve: "continuous",
  },
  info: {
    paddingTop: spacing.sm,
    gap: spacing.xxs,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  title: {
    flex: 1,
  },
});
