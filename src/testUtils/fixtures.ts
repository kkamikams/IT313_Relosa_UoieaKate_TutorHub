import { TutorSession } from "@/types/tutoring";
export function makeSession(
  overrides: Partial<TutorSession> = {},
): TutorSession {
  return {
    id: 1,
    subject: "Data Structures",
    tutor: "Ana Cruz, BSIT 4",
    category: "Programming",
    description: "Linked lists and trees.",
    day: "Mon",
    start_time: "15:00",
    end_time: "16:30",
    room: "ICT Building, Lab 2",
    lat: 8.4542,
    lng: 124.6319,
    seats: 5,
    color: "#2563EB",
    ...overrides,
  };
}
