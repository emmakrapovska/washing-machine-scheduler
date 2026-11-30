import { useState } from 'react';
import machineApi from '../api/machineApi.ts';
import type { CreateMachineRequest } from '../api/types/machine.ts';
import getErrorMessage from '../utils/errorMessage.ts';
import useSnackbar from './useSnackbar.ts';

const useMachineActions = (onSuccess: () => void) => {
    const [loading, setLoading] = useState<boolean>(false);
    const { showSnackbar } = useSnackbar();

    const run = async (action: () => Promise<unknown>, successMessage: string, errorMessage: string) => {
        setLoading(true);
        try {
            await action();
            showSnackbar(successMessage, 'success');
            onSuccess();
            return true;
        } catch (err) {
            showSnackbar(getErrorMessage(err, errorMessage), 'error');
            return false;
        } finally {
            setLoading(false);
        }
    };

    const create = (data: CreateMachineRequest) =>
        run(() => machineApi.create(data), 'Machine added', 'Failed to add machine');

    const update = (id: number, data: CreateMachineRequest) =>
        run(() => machineApi.update(id, data), 'Machine updated', 'Update failed');

    const remove = (id: number) =>
        run(() => machineApi.delete(id), 'Machine deleted', 'Deletion failed (it may still have bookings)');

    return { create, update, remove, loading };
};

export default useMachineActions;
