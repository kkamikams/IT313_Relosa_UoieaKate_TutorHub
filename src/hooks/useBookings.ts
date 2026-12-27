import { useQuery } from "@tanstack/react-query";
import { fetchBookings } from "@/services/bookingsApi";
import { useAuth } from "@/context/AuthContext";

export function useBookings() {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: ["bookings", userId],
    queryFn: fetchBookings,
    enabled: !!userId,
    staleTime: 30_000,
  });
}
