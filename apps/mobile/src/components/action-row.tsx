import { Button, Icon, Row, Spacer, Text, type IconName } from "@expo/ui";

import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

type ActionRowProps = {
  icon?: IconName;
  label: string;
  detail?: string;
  disabled?: boolean;
  onPress: () => void;
  tone?: string;
};

export function ActionRow({ icon, label, detail, disabled, onPress, tone }: ActionRowProps) {
  const { formColors } = useTheme();
  const color = disabled ? formColors.textMuted : (tone ?? formColors.accent);

  return (
    <Button variant="text" onPress={onPress} disabled={disabled}>
      <Row alignment="center" spacing={Spacing.sm}>
        {icon ? <Icon name={icon} size={20} color={color} /> : null}
        <Text textStyle={{ fontSize: 17, color }}>{label}</Text>
        <Spacer flexible />
        {detail ? (
          <Text textStyle={{ fontSize: 15, color: formColors.textMuted }}>{detail}</Text>
        ) : null}
      </Row>
    </Button>
  );
}
