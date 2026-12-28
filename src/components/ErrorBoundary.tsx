import React from "react";
import { StyleSheet, Text, View } from "react-native";
import PrimaryButton from "@/components/PrimaryButton";
import { colors } from "@/theme";
type State = { hasError: boolean };
export default class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  state: State = { hasError: false };
  static getDerivedStateFromError(): State {
    return { hasError: true };
  }
  componentDidCatch(error: Error) {
    console.log("ErrorBoundary caught:", error.message);
  }
  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.c}>
          <Text style={styles.title}>Something went wrong</Text>
          <Text style={styles.text}>TutorHub hit an unexpected error.</Text>
          <PrimaryButton
            title="Try again"
            onPress={() =>
              this.setState({
                hasError: false,
              })
            }
          />
        </View>
      );
    }
    return this.props.children;
  }
}
const styles = StyleSheet.create({
  c: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: colors.bg,
  },
  title: { fontSize: 20, fontWeight: "800", color: colors.navy },
  text: { color: colors.muted, marginVertical: 8, textAlign: "center" },
});
