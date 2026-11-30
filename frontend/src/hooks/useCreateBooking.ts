import { useState } from 'react';
import getErrorMessage from '../utils/errorMessage.ts';
import bookingApi from '../api/bookingApi.ts';
import type { CreateBookingRequest } from '../api/types/booking.ts';
import useSnackbar from './useSnackbar.ts';

const useCreateBooking = (onSuccess: () => void) => {
    const [loading, setLoading] = useState(false);
    const { showSnackbar } = useSnackbar();

    const createBooking = async (data: CreateBookingRequest) => {
        setLoading(true);
        try {
            await bookingApi.create(data);
            showSnackbar('Booking created!', 'success');
            onSuccess();
        } catch (err) {
            showSnackbar(getErrorMessage(err, 'Booking failed'), 'error');
        } finally {
            setLoading(false);
        }
    };

    return { createBooking, loading };
};

export default useCreateBooking;