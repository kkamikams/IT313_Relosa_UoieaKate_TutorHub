import React, { useMemo, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SESSIONS } from '@/data/sessions';
import { Category } from '@/types/tutoring';
import { AppStackParamList } from '@/navigation/types';
import { filterSessions } from '@/utils/filterSessions';
import SessionCard from '@/utils/components/SessionCard';
import FilterChip from '@/utils/components/FilterChip';
import { colors } from '@/theme';

const CATEGORIES: (Category | 'All')[] = [
    'All',
    'Programming',
    'Math',
    'Science',
    'Languages',
    'Business',
];

export default function SessionsScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState<Category | 'All'>('All');
    const [refreshing, setRefreshing] = useState(false);
    const filtered = useMemo(
        () => filterSessions(SESSIONS, query, category),
        [query, category],
    );

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 600);
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.search}
                placeholder="Search subject or tutor"
                value={query}
                onChangeText={setQuery}
                autoCorrect={false}
            />
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.chips}
            >
                {CATEGORIES.map((c) => (
                    <FilterChip
                        key={c}
                        label={c}
                        selected={c === category}
                        onPress={() => setCategory(c)}
                    />
                ))}
            </ScrollView>
            <FlatList
                data={filtered}
                keyExtractor={(session) => String(session.id)}
                renderItem={({ item }) => (
                    <SessionCard
                        session={item}
                        booked={false}
                        onPress={(id) => navigation.navigate('SessionDetails', { sessionId: id })}
                    />
                )}
                ListHeaderComponent={
                    <Text style={styles.count}>{filtered.length} sessions this week</Text>
                }
                ListEmptyComponent={
                    <Text style={styles.empty}>No sessions match your search.</Text>
                }
                refreshing={refreshing}
                onRefresh={onRefresh}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.list}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    search: {
        margin: 12,
        marginBottom: 8,
        padding: 10,
        borderRadius: 10,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: colors.border,
    },
    chips: { flexGrow: 0, paddingHorizontal: 12, marginBottom: 8 },
    list: { padding: 12, paddingTop: 4 },
    count: { fontSize: 12, color: colors.muted, marginBottom: 8 },
    empty: { textAlign: 'center', color: colors.muted, marginTop: 32 },
});