import { Platform, StyleSheet, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { destinations } from "@/constants/destinations";
import { colors, spacing } from "@/theme";

import { ChannelBanner } from "./components/channel-banner";
import { DestinationCard } from "./components/destination-card";

export function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const topInset = Platform.select({ android: insets.top, default: 0 });

  return (
    <FlatList
      style={styles.list}
      contentInsetAdjustmentBehavior="automatic"
      data={destinations}
      keyExtractor={(item) => item.id}
      contentContainerStyle={[styles.content, { paddingTop: topInset + spacing.sm }]}
      ListHeaderComponent={
        <View style={styles.header}>
          <ThemedText variant="largeTitle">Explore</ThemedText>
          <ThemedText variant="subhead">Handpicked destinations around the world</ThemedText>
          <ChannelBanner />
        </View>
      }
      renderItem={({ item }) => <DestinationCard destination={item} />}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    backgroundColor: colors.systemBackground,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
    gap: spacing.lg,
  },
  header: {
    gap: spacing.sm,
  },
});
