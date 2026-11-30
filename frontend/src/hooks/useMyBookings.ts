import { useMemo } from 'react';
import useAuth from './useAuth.ts';
import useBookings from './useBookings.ts';

const useMyBookings = () => {
    const { user } = useAuth();
    const { bookings: allBookings, loading, refetch } = useBookings();

    const bookings = useMemo(
        () => allBookings.filter((b) => b.studentId === user?.studentId),
        [allBookings, user?.studentId]
    );

    return { bookings, loading, refetch };
};

export default useMyBookings;
