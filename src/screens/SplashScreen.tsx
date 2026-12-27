import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { colors } from "@/theme";

export default function SplashScreen() {
  return (
    <View style={styles.c}>
      <Text style={styles.title}>TutorHub</Text>
      <ActivityIndicator color="#fff" style={styles.spinner} />
    </View>
  );
}

const styles = StyleSheet.create({
  c: {
    flex: 1,
    backgroundColor: colors.navy,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { color: "#fff", fontSize: 34, fontWeight: "800" },
  spinner: { marginTop: 16 },
});
