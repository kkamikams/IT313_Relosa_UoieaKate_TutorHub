import { Booking, Day, TutorSession } from "@/types/tutoring";

export type BookingRow = { booking: Booking; session: TutorSession };
export type DaySection = { title: Day; data: BookingRow[] };

const ORDER: Day[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function groupByDay(rows: BookingRow[]): DaySection[] {
  return ORDER.map((day) => ({
    title: day,
    data: rows
      .filter((r) => r.session.day === day)
      .sort((a, b) => a.session.start_time.localeCompare(b.session.start_time)),
  })).filter((section) => section.data.length > 0);
}
