import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '@/theme';

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'yellow' | 'outline' | 'danger';
};

export default function PrimaryButton({ title, onPress, disabled = false, variant = 'primary' }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [styles.base, styles[variant], (pressed || disabled) && styles.dim]}
    >
      <Text style={[styles.text, (variant === 'outline' || variant === 'danger' || variant === 'yellow') && styles.darkText, variant === 'danger' && styles.dangerText]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { paddingVertical: 13, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  primary: { backgroundColor: colors.navy },
  yellow: { backgroundColor: colors.yellow },
  outline: { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.navy },
  danger: { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.red },
  dim: { opacity: 0.55 },
  text: { color: '#fff', fontWeight: '700', fontSize: 15 },
  darkText: { color: colors.navy },
  dangerText: { color: colors.red },
});