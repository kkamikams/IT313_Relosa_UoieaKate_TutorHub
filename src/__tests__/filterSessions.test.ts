import { filterSessions } from "@/utils/filterSessions";
import { makeSession } from "@/testUtils/fixtures";
const sessions = [
  makeSession({
    id: 1,
    subject: "Data Structures",
    tutor: "Ana Cruz",
    category: "Programming",
  }),
  makeSession({
    id: 2,
    subject: "Calculus 1",
    tutor: "Miguel Santos",
    category: "Math",
  }),
  makeSession({
    id: 3,
    subject: "Discrete Math",
    tutor: "Nina Flores",
    category: "Math",
  }),
];
describe("filterSessions", () => {
  it("returns everything for an empty query and All", () => {
    expect(filterSessions(sessions, "", "All")).toHaveLength(3);
  });
  it("matches the subject without regard to letter case", () => {
    expect(
      filterSessions(sessions, "CALCULUS", "All").map((s) => s.id),
    ).toEqual([2]);
  });
  it("matches the tutor name", () => {
    expect(filterSessions(sessions, "nina", "All").map((s) => s.id)).toEqual([
      3,
    ]);
  });
  it("narrows by category", () => {
    expect(filterSessions(sessions, "", "Math").map((s) => s.id)).toEqual([
      2, 3,
    ]);
  });
  it("combines the search text and the category", () => {
    expect(filterSessions(sessions, "dis", "Math").map((s) => s.id)).toEqual([
      3,
    ]);
  });
  it("returns an empty list when nothing matches", () => {
    expect(filterSessions(sessions, "zzz", "All")).toEqual([]);
  });
});
