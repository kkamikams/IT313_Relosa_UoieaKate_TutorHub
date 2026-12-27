import { makeSession } from "@/testUtils/fixtures";
import { filterSessions } from "@/utils/filterSessions";

describe("filterSessions", () => {
  const sessions = [
    makeSession(),
    makeSession({ id: 2, subject: "Calculus", tutor: "Luis Santos", category: "Math" }),
  ];

  it("filters by category", () => {
    expect(filterSessions(sessions, "", "Math")).toEqual([sessions[1]]);
  });

  it("filters by subject or tutor", () => {
    expect(filterSessions(sessions, "ana", "All")).toEqual([sessions[0]]);
  });

  it("treats a blank query as a match", () => {
    expect(filterSessions(sessions, "   ", "All")).toHaveLength(2);
  });
});