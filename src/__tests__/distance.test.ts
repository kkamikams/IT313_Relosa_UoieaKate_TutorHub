import { distanceM } from "@/utils/distance";
describe("distanceM", () => {
  it("is zero for the same point", () => {
    expect(distanceM(8.45, 124.63, 8.45, 124.63)).toBe(0);
  });
  it("is about 111195 meters for one degree of latitude", () => {
    expect(distanceM(0, 0, 1, 0)).toBeCloseTo(111195, -1);
  });
  it("is under 200 meters for two nearby points", () => {
    expect(distanceM(8.4542, 124.6319, 8.4546, 124.6319)).toBeLessThan(200);
  });
  it("is over 200 meters for points about 220 meters apart", () => {
    expect(distanceM(8.4542, 124.6319, 8.4562, 124.6319)).toBeGreaterThan(200);
  });
});
