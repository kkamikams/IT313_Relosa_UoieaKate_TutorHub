import { useEffect, useState } from "react";
import { fetchSessions } from "@/services/sessionsApi";
import { TutorSession } from "@/types/tutoring";

export function useSessions() {
  const [data, setData] = useState<TutorSession[] | undefined>(undefined);

  useEffect(() => {
    fetchSessions().then(setData);
  }, []);

  return { data };
}
