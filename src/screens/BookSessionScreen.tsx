import React, { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AppStackParamList } from "@/navigation/types";
import { useSessions } from "@/hooks/useSessions";
import { useBookSession } from "@/hooks/useBookSession";
import FormField from "@/components/FormField";
import PrimaryButton from "@/components/PrimaryButton";
import { BookingErrors, validateBooking } from "@/utils/validators";
import { colors } from "@/theme";
import { useBookedSessions } from "@/hooks/useBookedSessions";
import { hasConflict } from "@/utils/hasConflict";

type Props = NativeStackScreenProps<AppStackParamList, "BookSession">;

export default function BookSessionScreen({ route, navigation }: Props) {
  const { sessionId } = route.params;
  const { data: sessions } = useSessions();
  const session = sessions?.find((s) => s.id === sessionId);
  const book = useBookSession();
  const [studentId, setStudentId] = useState("");
  const [topic, setTopic] = useState("");
  const [errors, setErrors] = useState<BookingErrors>({});
  const [formError, setFormError] = useState("");
  const { bookedSessions } = useBookedSessions();
  const conflict = useMemo(
    () => (session ? hasConflict(session, bookedSessions) : null),
    [session, bookedSessions],
  );

  const handleSubmit = async () => {
    const found = validateBooking(studentId, topic);
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length > 0) return;
    try {
      await book.mutateAsync({
        sessionId,
        studentId: studentId.trim(),
        topic: topic.trim(),
      });
      navigation.goBack();
    } catch (e) {
      setFormError(
        e instanceof Error ? e.message : "Could not book this session.",
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={80}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>{session?.subject}</Text>
        {conflict && (
          <View style={styles.warning}>
            <Text style={styles.warningTitle}>Schedule conflict</Text>
            <Text style={styles.warningText}>
              You already booked {conflict.subject} on {conflict.day}
              {conflict.start_time}-{conflict.end_time}.
            </Text>
          </View>
        )}
        <FormField
          label="Student ID"
          value={studentId}
          onChangeText={setStudentId}
          keyboardType="number-pad"
          maxLength={10}
          placeholder="e.g. 2023301234"
          error={errors.studentId}
        />
        <FormField
          label="What do you need help with?"
          value={topic}
          onChangeText={setTopic}
          multiline
          placeholder="Topic or question"
          error={errors.topic}
        />
        {!!formError && <Text style={styles.error}>{formError}</Text>}
        <PrimaryButton
          title={
            book.isPending
              ? "Booking..."
              : conflict
                ? "Book anyway"
                : "Book session"
          }
          onPress={handleSubmit}
          disabled={book.isPending}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  container: { padding: 16 },
  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
    color: colors.text,
  },
  error: { color: colors.red, fontWeight: "600", marginBottom: 4 },
  warning: {
    backgroundColor: "#FEF3C7",
    borderColor: colors.yellow,
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
  },
  warningTitle: { fontWeight: "700", color: "#92400E" },
  warningText: { color: "#92400E", marginTop: 2 },
});
