import { orderChannels } from "./order-channels";

describe("orderChannels", () => {
  it("shows the first channel before anything is fetched", () => {
    expect(orderChannels([], "production")).toEqual(["production"]);
  });

  it("keeps the first channel on top and sorts the rest", () => {
    expect(orderChannels(["pr-2", "production", "empty"], "production")).toEqual([
      "production",
      "empty",
      "pr-2",
    ]);
  });

  it("sorts everything when there is no first channel", () => {
    expect(orderChannels(["pr-2", "empty"])).toEqual(["empty", "pr-2"]);
  });
});
