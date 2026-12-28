import { validateBooking, validateRegister } from "@/utils/validators";
describe("validators", () => {
  it("requires a 10 digit student ID and a topic of 5 characters", () => {
    expect(validateBooking("2023", "Lim")).toEqual({
      studentId: "A student ID has 10 digits.",
      topic: "Describe the topic in at least 5 characters.",
    });
    expect(validateBooking("2023301234", "Linked lists")).toEqual({});
  });
  it("checks that the confirm password matches", () => {
    expect(validateRegister("a@b.ph", "secret1", "secret2").confirm).toBe(
      "Passwords do not match.",
    );
  });
});
