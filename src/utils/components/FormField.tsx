import React from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { colors } from '@/theme';

type Props = TextInputProps & { label: string; error?: string };

export default function FormField({ label, error, ...inputProps }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor='#9CA3AF'
        {...inputProps}
        style={[styles.input, inputProps.multiline && styles.multiline, !!error && styles.inputError]}
      />
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: '600', color: colors.text, marginBottom: 4 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 10, fontSize: 15 },
  multiline: { minHeight: 90, textAlignVertical: 'top' },
  inputError: { borderColor: colors.red },
  error: { color: colors.red, fontSize: 12, marginTop: 4 },
});