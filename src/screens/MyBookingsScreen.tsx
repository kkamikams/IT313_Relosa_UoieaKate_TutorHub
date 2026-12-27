import React from "react";
import { StyleSheet, Text, View } from "react-native";
export default function MyBookingsScreen() {
  return (
    <View style={styles.c}>
      <Text>Your bookings will appear here.</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  c: { flex: 1, alignItems: "center", justifyContent: "center" },
});
