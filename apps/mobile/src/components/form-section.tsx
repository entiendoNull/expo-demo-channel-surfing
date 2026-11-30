import { Children, Fragment, type ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { colors, radius, spacing } from "@/theme";

import { ThemedText } from "./themed-text";

type FormSectionProps = {
  title?: string;
  footer?: string;
  children?: ReactNode;
};

export function FormSection({ title, footer, children }: FormSectionProps) {
  const rows = Children.toArray(children);

  return (
    <View style={styles.section}>
      {title ? (
        <ThemedText variant="footnote" style={styles.title}>
          {title.toUpperCase()}
        </ThemedText>
      ) : null}

      {rows.length > 0 ? (
        <View style={styles.card}>
          {rows.map((row, index) => (
            <Fragment key={index}>
              {index > 0 ? <View style={styles.separator} /> : null}
              {row}
            </Fragment>
          ))}
        </View>
      ) : null}

      {footer ? (
        <ThemedText variant="footnote" style={styles.footer}>
          {footer}
        </ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: spacing.sm,
  },
  title: {
    paddingHorizontal: spacing.md,
  },
  card: {
    borderRadius: radius.md,
    borderCurve: "continuous",
    overflow: "hidden",
    backgroundColor: colors.cellBackground,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: spacing.md,
    backgroundColor: colors.separator,
  },
  footer: {
    paddingHorizontal: spacing.md,
  },
});
