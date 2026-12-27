import React, { useCallback, useMemo } from 'react';
import { SectionList, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '@/navigation/types';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import { groupByDay } from '@/utils/groupByDay';
import { Day } from '@/types/tutoring';
import SessionCard from '@/components/SessionCard';
import StatusView from '@/components/StatusView';
import { colors } from '@/theme';

const FULL_DAY: Record<Day, string> = {
  Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday',
};

export default function MyBookingsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { data: bookings, isLoading, isError, error, refetch, isRefetching } = useBookings();
  const { data: sessions } = useSessions();

  const sections = useMemo(
    () =>
      groupByDay(
        (bookings ?? []).flatMap((b) => {
          const s = sessions?.find((x) => x.id === b.session_id);
          return s ? [{ booking: b, session: s }] : [];
        })
      ),
    [bookings, sessions]
  );

  const handlePress = useCallback(
    (id: number) => navigation.navigate('SessionDetails', { sessionId: id }),
    [navigation]
  );

  if (isLoading) return <StatusView kind='loading' message='Loading your bookings...' />;
  if (isError) return <StatusView kind='error' message={error?.message} onRetry={() => refetch()} />;

  return (
    <SectionList
      style={styles.list}
      contentContainerStyle={styles.content}
      sections={sections}
      keyExtractor={(r) => String(r.booking.id)}
      stickySectionHeadersEnabled={false}
      renderSectionHeader={({ section }) => <Text style={styles.header}>{FULL_DAY[section.title]}</Text>}
      renderItem={({ item }) => (
        <SessionCard session={item.session} booked checkedIn={item.booking.checked_in} onPress={handlePress} />
      )}
      ListEmptyComponent={<Text style={styles.empty}>You have no bookings yet.</Text>}
      ListFooterComponent={<Text style={styles.note}>Only your own bookings appear here (RLS).</Text>}
      refreshing={isRefetching}
      onRefresh={() => refetch()}
    />
  );
}

const styles = StyleSheet.create({
  list: { backgroundColor: colors.bg },
  content: { padding: 12 },
  header: { fontSize: 13, fontWeight: '800', color: colors.navy, marginBottom: 6, marginTop: 4 },
  empty: { textAlign: 'center', color: colors.muted, marginTop: 32 },
  note: { textAlign: 'center', color: colors.muted, fontSize: 12, marginTop: 12, fontStyle: 'italic' },
});