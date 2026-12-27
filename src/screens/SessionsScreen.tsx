import React, { useCallback, useMemo } from "react";
import {
  FlatList,
  ListRenderItemInfo,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Category, TutorSession } from "@/types/tutoring";
import { AppStackParamList } from "@/navigation/types";
import { filterSessions } from "@/utils/filterSessions";
import { useSessions } from "@/hooks/useSessions";
import { useFilterStore } from "@/store/useFilterStore";
import SessionCard from "@/components/SessionCard";
import FilterChip from "@/components/FilterChip";
import StatusView from "@/components/StatusView";
import { colors } from "@/theme";
import { useBookedSessions } from "@/hooks/useBookedSessions";
import { hasConflict } from "@/utils/hasConflict";

const CATEGORIES: (Category | "All")[] = [
  "All",
  "Programming",
  "Math",
  "Science",
  "Languages",
  "Business",
];

export default function SessionsScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const query = useFilterStore((s) => s.query);
  const category = useFilterStore((s) => s.category);
  const setQuery = useFilterStore((s) => s.setQuery);
  const setCategory = useFilterStore((s) => s.setCategory);
  const clear = useFilterStore((s) => s.clear);
  const { data, isLoading, isError, error, refetch, isRefetching } =
    useSessions();
  const { bookings, bookedSessions } = useBookedSessions();
  const bookedIds = useMemo(
    () => new Set(bookings.map((b) => b.session_id)),
    [bookings],
  );
  const conflictIds = useMemo(() => {
    const ids = new Set<number>();
    (data ?? []).forEach((session) => {
      if (!bookedIds.has(session.id) && hasConflict(session, bookedSessions)) {
        ids.add(session.id);
      }
    });
    return ids;
  }, [data, bookedIds, bookedSessions]);

  const filtered = useMemo(
    () => filterSessions(data ?? [], query, category),
    [data, query, category],
  );

  const handlePress = useCallback(
    (id: number) => navigation.navigate("SessionDetails", { sessionId: id }),
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<TutorSession>) => (
      <SessionCard
        session={item}
        booked={bookedIds.has(item.id)}
        conflict={conflictIds.has(item.id)}
        onPress={handlePress}
      />
    ),
    [handlePress, bookedIds, conflictIds],
  );

  if (isLoading)
    return <StatusView kind="loading" message="Loading sessions..." />;
  if (isError)
    return (
      <StatusView
        kind="error"
        message={error?.message}
        onRetry={() => refetch()}
      />
    );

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
        renderItem={renderItem}
        ListHeaderComponent={
          <View style={styles.headerRow}>
            <Text style={styles.count}>
              {filtered.length} sessions this week
            </Text>
            <Pressable onPress={clear}>
              <Text style={styles.clear}>Clear</Text>
            </Pressable>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>No sessions match your search.</Text>
        }
        refreshing={isRefetching}
        onRefresh={() => refetch()}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  clear: { color: colors.navy, fontWeight: "700", fontSize: 12 },
  container: { flex: 1, backgroundColor: colors.bg },
  search: {
    margin: 12,
    marginBottom: 8,
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.border,
  },
  chips: { flexGrow: 0, paddingHorizontal: 12, marginBottom: 8 },
  list: { padding: 12, paddingTop: 4 },
  count: { fontSize: 12, color: colors.muted },
  empty: { textAlign: "center", color: colors.muted, marginTop: 32 },
});
