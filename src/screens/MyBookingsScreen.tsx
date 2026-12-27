import React, { useCallback } from "react";
import { FlatList, StyleSheet, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AppStackParamList } from "@/navigation/types";
import { useBookings } from "@/hooks/useBookings";
import { useSessions } from "@/hooks/useSessions";
import SessionCard from "@/components/SessionCard";
import StatusView from "@/components/StatusView";
import { colors } from "@/theme";

export default function MyBookingsScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const {
    data: bookings,
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
  } = useBookings();
  const { data: sessions } = useSessions();

  const handlePress = useCallback(
    (id: number) => navigation.navigate("SessionDetails", { sessionId: id }),
    [navigation],
  );

  if (isLoading)
    return <StatusView kind="loading" message="Loading your bookings..." />;
  if (isError)
    return (
      <StatusView
        kind="error"
        message={error?.message}
        onRetry={() => refetch()}
      />
    );

  const rows = (bookings ?? []).flatMap((b) => {
    const s = sessions?.find((x) => x.id === b.session_id);
    return s ? [{ booking: b, session: s }] : [];
  });

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.content}
      data={rows}
      keyExtractor={(r) => String(r.booking.id)}
      renderItem={({ item }) => (
        <SessionCard
          session={item.session}
          booked
          checkedIn={item.booking.checked_in}
          onPress={handlePress}
        />
      )}
      ListEmptyComponent={
        <Text style={styles.empty}>You have no bookings yet.</Text>
      }
      ListFooterComponent={
        <Text style={styles.note}>
          Only your own bookings appear here (RLS).
        </Text>
      }
      refreshing={isRefetching}
      onRefresh={() => refetch()}
    />
  );
}

const styles = StyleSheet.create({
  list: { backgroundColor: colors.bg },
  content: { padding: 12 },
  empty: { textAlign: "center", color: colors.muted, marginTop: 32 },
  note: {
    textAlign: "center",
    color: colors.muted,
    fontSize: 12,
    marginTop: 12,
    fontStyle: "italic",
  },
});
