import { FlatList, StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { destinations } from "@/constants/destinations";
import { useTheme } from "@/hooks/use-theme";

import { ChannelBanner } from "./components/channel-banner";
import { DestinationCard } from "./components/destination-card";

export function ExploreScreen() {
  const { colors } = useTheme();

  return (
    <FlatList
      style={{ backgroundColor: colors.background }}
      contentInsetAdjustmentBehavior="automatic"
      data={destinations}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.content}
      ListHeaderComponent={
        <View style={styles.header}>
          <ThemedText variant="largeTitle">Explore</ThemedText>
          <ThemedText muted>Handpicked destinations around the world</ThemedText>
          <ChannelBanner />
        </View>
      }
      renderItem={({ item }) => <DestinationCard destination={item} />}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 24,
    gap: 28,
  },
  header: {
    gap: 8,
  },
});
