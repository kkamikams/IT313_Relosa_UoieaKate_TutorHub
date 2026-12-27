import { useMemo } from "react";
import { useBookings } from "@/hooks/useBookings";
import { useSessions } from "@/hooks/useSessions";
import { Booking, TutorSession } from "@/types/tutoring";

const EMPTY: Booking[] = [];

export function useBookedSessions() {
  const { data: bookings } = useBookings();
  const { data: sessions } = useSessions();

  const bookedSessions = useMemo(
    () =>
      (bookings ?? EMPTY)
        .map((b) => sessions?.find((s) => s.id === b.session_id))
        .filter((s): s is TutorSession => !!s),
    [bookings, sessions],
  );

  return { bookings: bookings ?? EMPTY, bookedSessions };
}
