import { Button, Icon, Row, Spacer, Text, type IconName } from "@expo/ui";

import { colors, iconSize, spacing, type } from "@/theme";
import { fullRowButtonModifiers, fullRowContentModifiers } from "@/utils/full-row";

type ActionRowProps = {
  icon?: IconName;
  label: string;
  detail?: string;
  disabled?: boolean;
  onPress: () => void;
};

export function ActionRow({ icon, label, detail, disabled, onPress }: ActionRowProps) {
  const color = disabled ? colors.secondaryLabel : colors.tint;

  return (
    <Button variant="text" onPress={onPress} disabled={disabled} modifiers={fullRowButtonModifiers}>
      <Row alignment="center" spacing={spacing.sm} modifiers={fullRowContentModifiers}>
        {icon ? <Icon name={icon} size={iconSize.md} color={color} /> : null}
        <Text textStyle={{ ...type.body, color }}>{label}</Text>
        <Spacer flexible />
        {detail ? <Text textStyle={type.subhead}>{detail}</Text> : null}
      </Row>
    </Button>
  );
}
