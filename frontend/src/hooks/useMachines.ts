import { useState, useEffect, useCallback } from 'react';
import getErrorMessage from '../utils/errorMessage.ts';
import machineApi from '../api/machineApi.ts';
import type { MachineResponse } from '../api/types/machine.ts';
import useSnackbar from './useSnackbar.ts';

const useMachines = () => {
    const [machines, setMachines] = useState<MachineResponse[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const { showSnackbar } = useSnackbar();

    const fetchMachines = useCallback(async () => {
        try {
            const response = await machineApi.findAll();
            setMachines(response.data);
        } catch (err) {
            showSnackbar(getErrorMessage(err, 'Failed to load machines'), 'error');
        } finally {
            setLoading(false);
        }
    }, [showSnackbar]);

    useEffect(() => {
        // state only changes after the response arrives (after await), not synchronously
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchMachines();
    }, [fetchMachines]);

    return { machines, loading, refetch: fetchMachines };
};

export default useMachines;