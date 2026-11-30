import { useState } from 'react';
import bookingApi from '../api/bookingApi.ts';
import getErrorMessage from '../utils/errorMessage.ts';
import useSnackbar from './useSnackbar.ts';

const useBookingActions = (onSuccess: () => void) => {
    const [loadingId, setLoadingId] = useState<number | null>(null);
    const { showSnackbar } = useSnackbar();

    const run = async (id: number, action: () => Promise<unknown>, successMessage: string, errorMessage: string) => {
        setLoadingId(id);
        try {
            await action();
            showSnackbar(successMessage, 'success');
            onSuccess();
        } catch (err) {
            showSnackbar(getErrorMessage(err, errorMessage), 'error');
        } finally {
            setLoadingId(null);
        }
    };

    const confirm = (id: number) =>
        run(id, () => bookingApi.confirm(id), 'Attendance confirmed!', 'Confirmation failed');

    const cancel = (id: number) =>
        run(id, () => bookingApi.cancel(id), 'Booking canceled', 'Cancellation failed');

    const remove = (id: number) =>
        run(id, () => bookingApi.delete(id), 'Booking deleted', 'Deletion failed');

    return { confirm, cancel, remove, loadingId };
};

export default useBookingActions;
