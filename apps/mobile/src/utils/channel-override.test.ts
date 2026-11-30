import { getChannelOverride } from "./channel-override";

describe("getChannelOverride", () => {
  it("clears the override for the build channel", () => {
    expect(getChannelOverride("production", "production")).toBeNull();
  });

  it("clears the override when there is no channel", () => {
    expect(getChannelOverride(undefined, "production")).toBeNull();
  });

  it("keeps another channel as an override", () => {
    expect(getChannelOverride("pr-1", "production")).toEqual({ "expo-channel-name": "pr-1" });
  });
});
