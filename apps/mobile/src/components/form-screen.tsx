import type { ReactNode } from "react";
import { StyleSheet } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

import { colors, spacing } from "@/theme";

type FormScreenProps = {
  topInset?: number;
  bottomInset?: number;
  children?: ReactNode;
};

export function FormScreen({ topInset = 0, bottomInset = 0, children }: FormScreenProps) {
  return (
    <ScrollView
      style={styles.screen}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[
        styles.content,
        { paddingTop: topInset + spacing.md, paddingBottom: bottomInset + spacing.lg },
      ]}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.groupedBackground,
  },
  content: {
    paddingHorizontal: spacing.md,
    gap: spacing.lg,
  },
});
