import { Icon, Row, Spacer, Text, type IconName } from "@expo/ui";

import { colors, iconSize, monoFont, spacing, type } from "@/theme";

type InfoRowProps = {
  label: string;
  value: string;
  mono?: boolean;
  infoIcon?: IconName;
  onInfo?: () => void;
};

export function InfoRow({ label, value, mono, infoIcon, onInfo }: InfoRowProps) {
  return (
    <Row alignment="center" spacing={spacing.sm}>
      <Text textStyle={type.body}>{label}</Text>
      {onInfo && infoIcon ? (
        <Icon name={infoIcon} size={iconSize.sm} color={colors.tint} onPress={onInfo} />
      ) : null}
      <Spacer flexible />
      <Text
        numberOfLines={1}
        textStyle={{ ...type.body, color: colors.secondaryLabel, fontFamily: mono ? monoFont : undefined }}
      >
        {value}
      </Text>
    </Row>
  );
}
