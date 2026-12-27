import React, { useEffect } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AppStackParamList } from "@/navigation/types";
import { useSessions } from "@/hooks/useSessions";
import PrimaryButton from "@/components/PrimaryButton";
import { colors } from "@/theme";

type Props = NativeStackScreenProps<AppStackParamList, "SessionDetails">;

export default function SessionDetailsScreen({ route, navigation }: Props) {
  const { data: sessions } = useSessions();
  const session = sessions?.find((s) => s.id === route.params.sessionId);

  useEffect(() => {
    if (session) navigation.setOptions({ title: session.subject });
  }, [navigation, session]);

  if (!session) {
    return (
      <View style={styles.c}>
        <Text>Session not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.c}>
      <View style={[styles.hero, { backgroundColor: session.color }]}>
        <Text style={styles.initial}>{session.subject.charAt(0)}</Text>
      </View>
      <Text style={styles.title}>{session.subject}</Text>
      <Text style={styles.meta}>
        {session.category} · {session.seats} seats
      </Text>
      <Text style={styles.desc}>{session.description}</Text>
      <View style={styles.box}>
        <Text style={styles.label}>Tutor</Text>
        <Text style={styles.value}>{session.tutor}</Text>
        <Text style={styles.label}>When</Text>
        <Text style={styles.value}>
          {session.day}, {session.start_time}–{session.end_time}
        </Text>
        <Text style={styles.label}>Where</Text>
        <Text style={styles.value}>{session.room}</Text>
      </View>
      <PrimaryButton
        title="Book this session"
        onPress={() =>
          navigation.navigate("BookSession", { sessionId: session.id })
        }
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  c: { padding: 16, backgroundColor: colors.bg, flexGrow: 1 },
  hero: {
    height: 110,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  initial: { color: "#fff", fontSize: 48, fontWeight: "700" },
  title: { fontSize: 22, fontWeight: "700", marginTop: 12, color: colors.text },
  meta: { color: colors.muted, marginTop: 2 },
  desc: { marginTop: 8, color: colors.text },
  box: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginVertical: 14,
  },
  label: { fontSize: 11, color: colors.muted, marginTop: 6 },
  value: { fontSize: 15, fontWeight: "700", color: colors.text },
});
