import { TutorSession } from "@/types/tutoring";

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function hasConflict(
  candidate: TutorSession,
  bookedSessions: TutorSession[],
): TutorSession | null {
  const start = toMinutes(candidate.start_time);
  const end = toMinutes(candidate.end_time);
  for (const booked of bookedSessions) {
    if (booked.id === candidate.id || booked.day !== candidate.day) continue;
    const overlaps =
      start < toMinutes(booked.end_time) && toMinutes(booked.start_time) < end;
    if (overlaps) return booked;
  }
  return null;
}
