import { useState, useEffect, useCallback } from 'react';
import bookingApi from '../api/bookingApi.ts';
import type { BookingResponse } from '../api/types/booking.ts';
import getErrorMessage from '../utils/errorMessage.ts';
import useSnackbar from './useSnackbar.ts';

const byStartTimeDesc = (a: BookingResponse, b: BookingResponse) =>
    new Date(b.startTime).getTime() - new Date(a.startTime).getTime();

const useBookings = () => {
    const [bookings, setBookings] = useState<BookingResponse[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const { showSnackbar } = useSnackbar();

    const fetchBookings = useCallback(async () => {
        try {
            const response = await bookingApi.findAll();
            setBookings([...response.data].sort(byStartTimeDesc));
        } catch (err) {
            showSnackbar(getErrorMessage(err, 'Failed to load bookings'), 'error');
        } finally {
            setLoading(false);
        }
    }, [showSnackbar]);

    useEffect(() => {
        // state only changes after the response arrives (after await), not synchronously
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchBookings();
    }, [fetchBookings]);

    return { bookings, loading, refetch: fetchBookings };
};

export default useBookings;
