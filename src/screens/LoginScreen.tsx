import React, { useState } from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AuthStackParamList } from "@/navigation/types";
import AuthLayout from "@/components/AuthLayout";
import FormField from "@/components/FormField";
import PrimaryButton from "@/components/PrimaryButton";
import { signIn } from "@/services/authApi";
import { AuthErrors, validateLogin } from "@/utils/validators";
import { colors } from "@/theme";

type Props = NativeStackScreenProps<AuthStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<AuthErrors>({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleLogin = async () => {
    const found = validateLogin(email, password);
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length > 0) return;
    setBusy(true);
    try {
      await signIn(email.trim(), password);
    } catch (e) {
      setFormError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="TutorHub" subtitle="Sign in to book a peer tutor.">
      <FormField
        label="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="you@ustp.edu.ph"
        error={errors.email}
      />
      <FormField
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
        error={errors.password}
      />
      {!!formError && <Text style={styles.error}>{formError}</Text>}
      <PrimaryButton
        title={busy ? "Logging in..." : "Log in"}
        onPress={handleLogin}
        disabled={busy}
      />
      <Pressable onPress={() => navigation.navigate("Register")}>
        <Text style={styles.link}>New here? Create an account</Text>
      </Pressable>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  error: { color: colors.red, fontWeight: "600", marginBottom: 4 },
  link: {
    textAlign: "center",
    marginTop: 18,
    color: colors.navy,
    fontWeight: "700",
  },
});
