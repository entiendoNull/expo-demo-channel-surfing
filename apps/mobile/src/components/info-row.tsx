import { Icon, Row, Spacer, Text, type IconName } from "@expo/ui";

import { MonoFont, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

type InfoRowProps = {
  label: string;
  value: string;
  mono?: boolean;
  infoIcon?: IconName;
  onInfo?: () => void;
};

export function InfoRow({ label, value, mono, infoIcon, onInfo }: InfoRowProps) {
  const { formColors } = useTheme();

  return (
    <Row alignment="center" spacing={Spacing.sm}>
      <Text textStyle={{ fontSize: 15, color: formColors.text }}>{label}</Text>
      {onInfo && infoIcon ? (
        <Icon name={infoIcon} size={16} color={formColors.accent} onPress={onInfo} />
      ) : null}
      <Spacer flexible />
      <Text
        numberOfLines={1}
        textStyle={{
          fontSize: 15,
          color: formColors.textMuted,
          fontFamily: mono ? MonoFont : undefined,
          textAlign: "right",
        }}
      >
        {value}
      </Text>
    </Row>
  );
}
