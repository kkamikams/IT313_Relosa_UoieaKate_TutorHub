import React, { useState } from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AuthStackParamList } from "@/navigation/types";
import AuthLayout from "@/components/AuthLayout";
import FormField from "@/components/FormField";
import PrimaryButton from "@/components/PrimaryButton";
import { signUp } from "@/services/authApi";
import { AuthErrors, validateRegister } from "@/utils/validators";
import { colors } from "@/theme";

type Props = NativeStackScreenProps<AuthStackParamList, "Register">;

export default function RegisterScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<AuthErrors>({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleRegister = async () => {
    const found = validateRegister(email, password, confirm);
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length > 0) return;
    setBusy(true);
    try {
      await signUp(email.trim(), password);
    } catch (e) {
      setFormError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout
      title="Create account"
      subtitle="Join TutorHub with your school email."
    >
      <FormField
        label="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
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
      <FormField
        label="Confirm password"
        value={confirm}
        onChangeText={setConfirm}
        secureTextEntry
        autoCapitalize="none"
        error={errors.confirm}
      />
      {!!formError && <Text style={styles.error}>{formError}</Text>}
      <PrimaryButton
        title={busy ? "Creating account..." : "Register"}
        onPress={handleRegister}
        disabled={busy}
      />
      <Pressable onPress={() => navigation.goBack()}>
        <Text style={styles.link}>Already have an account? Log in</Text>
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
