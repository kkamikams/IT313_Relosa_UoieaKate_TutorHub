import { makeSession } from "@/testUtils/fixtures";
import { hasConflict } from "@/utils/hasConflict";

describe("hasConflict", () => {
  it("detects overlapping sessions on the same day", () => {
    const candidate = makeSession();
    const booked = makeSession({
      id: 2,
      start_time: "15:30",
      end_time: "16:00",
    });
    expect(hasConflict(candidate, [booked])).toEqual(booked);
  });

  it("ignores sessions on other days", () => {
    const candidate = makeSession();
    const booked = makeSession({ id: 2, day: "Tue" });
    expect(hasConflict(candidate, [booked])).toBeNull();
  });

  it("ignores the candidate itself", () => {
    const candidate = makeSession();
    expect(hasConflict(candidate, [candidate])).toBeNull();
  });
});