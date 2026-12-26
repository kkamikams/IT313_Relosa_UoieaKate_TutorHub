import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '@/theme';

type Props = { label: string; selected: boolean; onPress: () => void };

export default function FilterChip({ label, selected, onPress }: Props) {
    return (
        <Pressable
            onPress={onPress}
            style={[styles.chip, selected && styles.selected]}
        >
            <Text style={[styles.text, selected && styles.selectedText]}>
                {label}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    chip: {
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 16,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: colors.border,
        marginRight: 8,
    },
    selected: { backgroundColor: colors.navy, borderColor: colors.navy },
    text: { fontSize: 12, color: colors.text, fontWeight: '600' },
    selectedText: { color: '#fff' },
});
