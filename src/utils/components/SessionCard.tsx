import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { TutorSession } from '@/types/tutoring';
import { colors } from '@/theme';

type Props = {
    session: TutorSession;
    booked: boolean;
    checkedIn?: boolean;
    conflict?: boolean;
    onPress: (id: number) => void;
};

function SessionCard({ session, booked, checkedIn = false, conflict = false, onPress }: Props) {
    return (
        <Pressable onPress={() => onPress(session.id)}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        >
            <View style={[styles.circle, { backgroundColor: session.color }]}>
                <Text style={styles.initial}>{session.subject.charAt(0).toUpperCase()}</Text>
            </View>
            <View style={styles.body}>
                <View style={styles.row}>
                    <Text style={styles.title}>{session.subject}</Text>
                    {booked && <Text style={styles.badge}>Booked</Text>}
                    {checkedIn && <Text style={styles.checked}>Checked in</Text>}
                    {conflict && !booked && <Text style={styles.conflict}>Conflict</Text>}
                </View>
                <Text style={styles.meta}>
                    {session.category} · {session.day} {session.start_time}-
                    {session.end_time}
                </Text>
                <Text style={styles.desc} numberOfLines={2}>
                    {session.description}
                </Text>
            </View>
        </Pressable>
    );
}

export default SessionCard;
const pill = {
 fontSize: 11,
 fontWeight: '700' as const,
 paddingHorizontal: 8,
 paddingVertical: 2,
 borderRadius: 8,
 overflow: 'hidden' as const,
};
const styles = StyleSheet.create({
 card: {
 flexDirection: 'row',
 backgroundColor: colors.card,
 borderRadius: 12,
 padding: 12,
 marginBottom: 12,
 ...Platform.select({
 ios: { shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 6,
shadowOffset: { width: 0, height: 2 } },
 android: { elevation: 3 },
 default: {},
 }),
 },
 pressed: { opacity: 0.85 },
 circle: { width: 44, height: 44, borderRadius: 22, alignItems: 'center',
justifyContent: 'center', marginRight: 12 },
 initial: { color: '#fff', fontSize: 20, fontWeight: '700' },
 body: { flex: 1 },
 row: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8
},
 title: { fontSize: 16, fontWeight: '700', color: colors.text },
 meta: { fontSize: 12, color: colors.muted, marginTop: 2 },
 desc: { fontSize: 13, color: colors.text, marginTop: 4 },
 badge: { ...pill, backgroundColor: '#FDE68A', color: '#92400E' },
 checked: { ...pill, backgroundColor: '#DCFCE7', color: '#166534' },
 conflict: { ...pill, backgroundColor: '#FEE2E2', color: '#991B1B' },
});