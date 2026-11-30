import { FlatList, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { destinations } from "@/constants/destinations";
import { useTheme } from "@/hooks/use-theme";

import { ChannelBanner } from "./components/channel-banner";
import { DestinationCard } from "./components/destination-card";

export function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  return (
    <FlatList
      style={{ backgroundColor: colors.background }}
      contentInsetAdjustmentBehavior="never"
      data={destinations}
      keyExtractor={(item) => item.id}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 96 },
      ]}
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
    gap: 28,
  },
  header: {
    gap: 8,
  },
});
