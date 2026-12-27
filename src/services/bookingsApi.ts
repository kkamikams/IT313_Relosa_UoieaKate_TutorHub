import { supabase } from '@/services/supabase';
import { Booking } from '@/types/tutoring';

export async function fetchBookings(): Promise<Booking[]> {
  const { data, error } = await supabase.from('bookings').select('*').order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data as Booking[];
}

export async function createBooking(input: { sessionId: number; studentId: string; topic: string }): Promise<void> {
  const { error } = await supabase.from('bookings').insert({
    session_id: input.sessionId,
    student_id: input.studentId,
    topic: input.topic,
  });
  if (error) {
    if (error.code === '23505') throw new Error('You already booked this session.');
    throw new Error(error.message);
  }
}

export async function cancelBooking(id: number): Promise<void> {
  const { error } = await supabase.from('bookings').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function checkInBooking(id: number): Promise<void> {
  const { error } = await supabase.from('bookings').update({ checked_in: true }).eq('id', id);
  if (error) throw new Error(error.message);
}