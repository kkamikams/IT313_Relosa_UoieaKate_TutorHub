import { validateBooking, validateLogin, validateRegister } from "@/utils/validators";

describe("validators", () => {
  it("validates a booking", () => {
    expect(validateBooking("123", "Hi")).toEqual({
      studentId: "A student ID has 10 digits.",
      topic: "Describe the topic in at least 5 characters.",
    });
  });

  it("validates login fields", () => {
    expect(validateLogin("bad-email", "123")).toEqual({
      email: "Enter a valid email address.",
      password: "Password must be at least 6 characters.",
    });
  });

  it("validates matching registration passwords", () => {
    expect(validateRegister("student@example.com", "secret", "secret")).toEqual({});
  });
});