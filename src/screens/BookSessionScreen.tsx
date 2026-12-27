import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AppStackParamList } from "@/navigation/types";
import { useSessions } from "@/hooks/useSessions";
import FormField from "@/components/FormField";
import PrimaryButton from "@/components/PrimaryButton";
import { BookingErrors, validateBooking } from "@/utils/validators";
import { colors } from "@/theme";

type Props = NativeStackScreenProps<AppStackParamList, "BookSession">;

export default function BookSessionScreen({ route, navigation }: Props) {
  const { data: sessions } = useSessions();
  const session = sessions?.find((s) => s.id === route.params.sessionId);
  const [studentId, setStudentId] = useState("");
  const [topic, setTopic] = useState("");
  const [errors, setErrors] = useState<BookingErrors>({});

  const handleSubmit = () => {
    const found = validateBooking(studentId, topic);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    Alert.alert("Booked!", `You booked ${session?.subject ?? "the session"}.`, [
      { text: "OK", onPress: () => navigation.goBack() },
    ]);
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
        <PrimaryButton title="Book session" onPress={handleSubmit} />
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
});
