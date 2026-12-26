export type BookingErrors = { studentId?: string; topic?: string };
export function validateBooking(
  studentId: string,
  topic: string,
): BookingErrors {
  const errors: BookingErrors = {};
  if (!/^[0-9]{10}$/.test(studentId.trim())) {
    errors.studentId = "A student ID has 10 digits.";
  }
  if (topic.trim().length < 5) {
    errors.topic = "Describe the topic in at least 5 characters.";
  }
  return errors;
}
