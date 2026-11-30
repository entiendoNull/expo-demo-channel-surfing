import { NativeTabs } from "expo-router/native-tabs";

import { useBrandColors } from "@/theme";

export default function TabLayout() {
  const brand = useBrandColors();

  return (
    <NativeTabs minimizeBehavior="onScrollDown" tintColor={brand.accent}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Icon sf="photo.on.rectangle.angled" md="photo_library" />
        <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="settings">
        <NativeTabs.Trigger.Icon sf="gearshape.fill" md="settings" />
        <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
