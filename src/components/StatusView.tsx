import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import PrimaryButton from "@/components/PrimaryButton";
import { colors } from "@/theme";

type Props = {
  kind: "loading" | "error";
  message?: string;
  onRetry?: () => void;
};

export default function StatusView({ kind, message, onRetry }: Props) {
  if (kind === "loading") {
    return (
      <View style={styles.c}>
        <ActivityIndicator size="large" color={colors.navy} />
        <Text style={styles.text}>{message ?? "Loading..."}</Text>
      </View>
    );
  }
  return (
    <View style={styles.c}>
      <Text style={styles.error}>{message ?? "Something went wrong."}</Text>
      {onRetry && (
        <View style={styles.btn}>
          <PrimaryButton title="Retry" onPress={onRetry} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  c: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: colors.bg,
  },
  text: { marginTop: 12, color: colors.muted },
  error: { color: colors.red, textAlign: "center", fontWeight: "600" },
  btn: { alignSelf: "stretch", paddingHorizontal: 48 },
});
