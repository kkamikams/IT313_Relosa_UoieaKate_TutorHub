import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '@/navigation/types';
import { useSessions } from '@/hooks/useSessions';
import { useBookedSessions } from '@/hooks/useBookedSessions';
import { useCancelBooking, useCheckIn } from '@/hooks/useBookSession';
import { cancelReminder, getCurrentCoords, scheduleReminder } from '@/services/device';
import { distanceM } from '@/utils/distance';
import PrimaryButton from '@/components/PrimaryButton';
import { colors } from '@/theme';

type Props = NativeStackScreenProps<AppStackParamList, 'SessionDetails'>;

export default function SessionDetailsScreen({ route, navigation }: Props) {
  const { sessionId } = route.params;
  const { data: sessions } = useSessions();
  const { bookings } = useBookedSessions();
  const cancel = useCancelBooking();
  const checkIn = useCheckIn();
  const [message, setMessage] = useState('');
  const [reminderId, setReminderId] = useState<string | null>(null);

  const session = sessions?.find((s) => s.id === sessionId);
  const booking = bookings.find((b) => b.session_id === sessionId);

  useEffect(() => {
    if (session) navigation.setOptions({ title: session.subject });
  }, [navigation, session]);

  const handleCheckIn = async () => {
    if (!session || !booking) return;
    setMessage('');
    try {
      const { lat, lng } = await getCurrentCoords();
      const meters = distanceM(lat, lng, session.lat, session.lng);
      if (meters <= 200) {
        await checkIn.mutateAsync(booking.id);
        setMessage('Checked in. Have a great session!');
      } else {
        setMessage(`You are ${Math.round(meters)} m away. Move closer to check in.`);
      }
    } catch (e) {
      setMessage(
        e instanceof Error && e.message === 'PERMISSION_DENIED'
          ? 'Location permission was refused. Allow it in Settings to check in.'
          : 'Could not read your location. Please try again.'
      );
    }
  };

  const handleReminder = async () => {
    if (!session) return;
    if (reminderId) {
      await cancelReminder(reminderId);
      setReminderId(null);
      setMessage('Reminder cancelled.');
      return;
    }
    const id = await scheduleReminder(session.subject, session.room);
    if (id) {
      setReminderId(id);
      setMessage('Reminder set. You will be notified in a few seconds.');
    } else {
      setMessage('Notification permission was refused.');
    }
  };

  const handleCancel = () => {
    if (!booking) return;
    Alert.alert('Cancel booking', 'Do you want to cancel this booking?', [
      { text: 'Keep it', style: 'cancel' },
      {
        text: 'Cancel booking',
        style: 'destructive',
        onPress: () => cancel.mutate(booking.id, { onSuccess: () => navigation.goBack() }),
      },
    ]);
  };

  if (!session) {
    return <View style={styles.c}><Text>Session not found.</Text></View>;
  }

  return (
    <ScrollView contentContainerStyle={styles.c}>
      <View style={[styles.hero, { backgroundColor: session.color }]}>
        <Text style={styles.initial}>{session.subject.charAt(0)}</Text>
      </View>
      <Text style={styles.title}>{session.subject}</Text>
      <Text style={styles.meta}>{session.category} · {session.seats} seats</Text>
      <Text style={styles.desc}>{session.description}</Text>
      <View style={styles.box}>
        <Text style={styles.label}>Tutor</Text>
        <Text style={styles.value}>{session.tutor}</Text>
        <Text style={styles.label}>When</Text>
        <Text style={styles.value}>{session.day}, {session.start_time}–{session.end_time}</Text>
        <Text style={styles.label}>Where</Text>
        <Text style={styles.value}>{session.room}</Text>
      </View>

      {!booking ? (
        <PrimaryButton title='Book this session' onPress={() => navigation.navigate('BookSession', { sessionId })} />
      ) : (
        <>
          <Text style={styles.booked}>You booked this session.</Text>
          <PrimaryButton title={booking.checked_in ? 'Checked in' : 'Check in'} onPress={handleCheckIn} disabled={booking.checked_in || checkIn.isPending} />
          <PrimaryButton title={reminderId ? 'Cancel reminder' : 'Remind me'} onPress={handleReminder} variant='yellow' />
          {!!message && <Text style={styles.message}>{message}</Text>}
          <PrimaryButton title='Cancel booking' onPress={handleCancel} variant='danger' disabled={cancel.isPending} />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  c: { padding: 16, backgroundColor: colors.bg, flexGrow: 1 },
  hero: { height: 110, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  initial: { color: '#fff', fontSize: 48, fontWeight: '700' },
  title: { fontSize: 22, fontWeight: '700', marginTop: 12, color: colors.text },
  meta: { color: colors.muted, marginTop: 2 },
  desc: { marginTop: 8, color: colors.text },
  box: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginVertical: 14 },
  label: { fontSize: 11, color: colors.muted, marginTop: 6 },
  value: { fontSize: 15, fontWeight: '700', color: colors.text },
  booked: { textAlign: 'center', color: colors.green, fontWeight: '700' },
  message: { backgroundColor: '#FEF3C7', padding: 10, borderRadius: 8, marginTop: 12, color: '#92400E', textAlign: 'center' },
});