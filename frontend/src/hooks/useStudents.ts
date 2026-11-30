import { useState, useEffect, useCallback } from 'react';
import studentApi from '../api/studentApi.ts';
import type { StudentResponse } from '../api/types/student.ts';
import getErrorMessage from '../utils/errorMessage.ts';
import useSnackbar from './useSnackbar.ts';

const useStudents = () => {
    const [students, setStudents] = useState<StudentResponse[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const { showSnackbar } = useSnackbar();

    const fetchStudents = useCallback(async () => {
        try {
            const response = await studentApi.findAll();
            setStudents(response.data);
        } catch (err) {
            showSnackbar(getErrorMessage(err, 'Failed to load students'), 'error');
        } finally {
            setLoading(false);
        }
    }, [showSnackbar]);

    useEffect(() => {
        // state only changes after the response arrives (after await), not synchronously
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchStudents();
    }, [fetchStudents]);

    return { students, loading, refetch: fetchStudents };
};

export default useStudents;
