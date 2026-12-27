import { distanceM } from "@/utils/distance";

describe("distanceM", () => {
  it("returns zero for the same coordinates", () => {
    expect(distanceM(8.4542, 124.6319, 8.4542, 124.6319)).toBe(0);
  });

  it("calculates a nearby distance", () => {
    const distance = distanceM(8.4542, 124.6319, 8.4552, 124.6329);
    expect(distance).toBeGreaterThan(140);
    expect(distance).toBeLessThan(160);
  });
});