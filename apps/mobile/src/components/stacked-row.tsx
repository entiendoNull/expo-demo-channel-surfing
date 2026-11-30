import { Column, Row, Spacer, Text } from "@expo/ui";

import { MonoFont, Spacing } from "@/constants/theme";
import { useCopy } from "@/hooks/use-copy";
import { useTheme } from "@/hooks/use-theme";

type StackedRowProps = {
  label: string;
  value: string;
  mono?: boolean;
  color?: string;
  copyable?: boolean;
};

export function StackedRow({ label, value, mono, color, copyable }: StackedRowProps) {
  const { formColors } = useTheme();
  const { copied, copy } = useCopy();

  return (
    <Column
      alignment="start"
      spacing={Spacing.xs / 2}
      style={{ paddingVertical: Spacing.xs }}
      onPress={copyable ? () => copy(value) : undefined}
    >
      <Row alignment="center">
        <Text textStyle={{ fontSize: 15, color: formColors.text }}>{label}</Text>
        <Spacer flexible />
        {copyable ? (
          <Text textStyle={{ fontSize: 13, color: formColors.accent }}>
            {copied ? "Copied" : "Copy"}
          </Text>
        ) : null}
      </Row>
      <Text
        textStyle={{
          fontSize: 13,
          color: color ?? formColors.textMuted,
          fontFamily: mono ? MonoFont : undefined,
        }}
      >
        {value}
      </Text>
    </Column>
  );
}
