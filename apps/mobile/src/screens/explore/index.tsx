import { StyleSheet, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";

import { ThemedText } from "@/components/themed-text";
import { destinations } from "@/constants/destinations";
import { colors, spacing } from "@/theme";

import { ChannelBanner } from "./components/channel-banner";
import { DestinationCard } from "./components/destination-card";

export function ExploreScreen() {
  return (
    <FlatList
      style={styles.list}
      contentInsetAdjustmentBehavior="automatic"
      data={destinations}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.content}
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
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
    gap: spacing.lg,
  },
  header: {
    gap: spacing.sm,
  },
});
