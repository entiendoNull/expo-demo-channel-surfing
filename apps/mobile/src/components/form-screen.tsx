import { FieldGroup, Host } from "@expo/ui";
import type { ReactNode } from "react";

type FormScreenProps = {
  bottomInset?: number;
  children?: ReactNode;
};

export function FormScreen({ bottomInset = 0, children }: FormScreenProps) {
  return (
    <Host style={{ flex: 1, paddingBottom: bottomInset }} useViewportSizeMeasurement>
      <FieldGroup>{children}</FieldGroup>
    </Host>
  );
}
