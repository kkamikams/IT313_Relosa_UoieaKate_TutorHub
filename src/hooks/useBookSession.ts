import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  cancelBooking,
  checkInBooking,
  createBooking,
} from "@/services/bookingsApi";

function useBookingsMutation<TVars>(fn: (vars: TVars) => Promise<void>) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: fn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["bookings"] }),
  });
}

export const useBookSession = () => useBookingsMutation(createBooking);
export const useCancelBooking = () => useBookingsMutation(cancelBooking);
export const useCheckIn = () => useBookingsMutation(checkInBooking);
