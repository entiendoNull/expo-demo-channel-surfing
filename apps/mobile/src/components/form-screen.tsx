import { FieldGroup, Host } from "@expo/ui";
import type { ReactNode } from "react";

type FormScreenProps = {
  topInset?: number;
  bottomInset?: number;
  children?: ReactNode;
};

export function FormScreen({ topInset = 0, bottomInset = 0, children }: FormScreenProps) {
  return (
    <Host style={{ flex: 1, paddingTop: topInset, paddingBottom: bottomInset }} useViewportSizeMeasurement>
      <FieldGroup>{children}</FieldGroup>
    </Host>
  );
}
