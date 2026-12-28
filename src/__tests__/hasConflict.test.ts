import { hasConflict } from "@/utils/hasConflict";
import { makeSession } from "@/testUtils/fixtures";

const booked = makeSession({
  id: 1,
  subject: "Data Structures",
  day: "Mon",
  start_time: "15:00",
  end_time: "16:30",
});

describe("hasConflict", () => {
  it("returns the booked session when the times overlap", () => {
    const candidate = makeSession({
      id: 2,
      subject: "Calculus 1",
      start_time: "15:30",
      end_time: "17:00",
    });
    expect(hasConflict(candidate, [booked])).toBe(booked);
  });

  it("returns null when one session starts exactly when the other ends", () => {
    const candidate = makeSession({
      id: 2,
      start_time: "16:30",
      end_time: "18:00",
    });
    expect(hasConflict(candidate, [booked])).toBeNull();
  });

  it("returns null when the sessions are on different days", () => {
    const candidate = makeSession({
      id: 2,
      day: "Tue",
      start_time: "15:00",
      end_time: "16:30",
    });
    expect(hasConflict(candidate, [booked])).toBeNull();
  });

  it("returns null when nothing is booked", () => {
    expect(hasConflict(makeSession({ id: 2 }), [])).toBeNull();
  });

  it("returns the first conflicting session", () => {
    const second = makeSession({
      id: 3,
      subject: "Other",
      start_time: "15:10",
      end_time: "15:40",
    });
    const candidate = makeSession({
      id: 2,
      start_time: "15:15",
      end_time: "16:00",
    });
    expect(hasConflict(candidate, [booked, second])).toBe(booked);
  });
});
