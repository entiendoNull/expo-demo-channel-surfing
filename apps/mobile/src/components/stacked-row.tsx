import { Column, Row, Spacer, Text } from "@expo/ui";
import type { ColorValue } from "react-native";

import { useCopy } from "@/hooks/use-copy";
import { colors, monoFont, spacing, type } from "@/theme";
import { fullRowContentModifiers } from "@/utils/full-row";

type StackedRowProps = {
  label: string;
  value: string;
  mono?: boolean;
  color?: ColorValue;
  copyable?: boolean;
};

export function StackedRow({ label, value, mono, color, copyable }: StackedRowProps) {
  const { copied, copy } = useCopy();

  return (
    <Column
      alignment="start"
      spacing={spacing.xxs}
      style={{ paddingVertical: spacing.xs }}
      onPress={copyable ? () => copy(value) : undefined}
      modifiers={fullRowContentModifiers}
    >
      <Row alignment="center">
        <Text textStyle={type.body}>{label}</Text>
        <Spacer flexible />
        {copyable ? (
          <Text textStyle={{ ...type.footnote, color: colors.tint }}>{copied ? "Copied" : "Copy"}</Text>
        ) : null}
      </Row>
      <Text
        numberOfLines={1}
        textStyle={{
          ...type.footnote,
          color: color ?? colors.secondaryLabel,
          fontFamily: mono ? monoFont : undefined,
        }}
      >
        {value}
      </Text>
    </Column>
  );
}
