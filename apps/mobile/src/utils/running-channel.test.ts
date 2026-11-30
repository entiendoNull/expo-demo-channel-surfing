import { getRunningChannel } from "./running-channel";

describe("getRunningChannel", () => {
  it("uses the channel of a downloaded update", () => {
    expect(
      getRunningChannel({ channel: "pr-1", isEmbeddedLaunch: false, isEmergencyLaunch: false }, "production"),
    ).toBe("pr-1");
  });

  it("uses the build channel for the embedded bundle, even when an override is set", () => {
    expect(
      getRunningChannel({ channel: "pr-1", isEmbeddedLaunch: true, isEmergencyLaunch: false }, "production"),
    ).toBe("production");
  });

  it("uses the build channel after an emergency launch", () => {
    expect(
      getRunningChannel({ channel: "pr-1", isEmbeddedLaunch: false, isEmergencyLaunch: true }, "production"),
    ).toBe("production");
  });

  it("falls back to the build channel when the update has no channel", () => {
    expect(
      getRunningChannel({ channel: null, isEmbeddedLaunch: false, isEmergencyLaunch: false }, "production"),
    ).toBe("production");
  });
});
