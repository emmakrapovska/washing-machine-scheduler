import { isAxiosError } from 'axios';

interface ApiError {
    status?: number;
    message?: string;
}

// Extracts the message from the backend's ApiError instead of the generic "Request failed with status code ..."
const getErrorMessage = (err: unknown, fallback: string): string => {
    if (isAxiosError<ApiError>(err)) {
        if (err.response?.data?.message) {
            return err.response.data.message;
        }
        if (!err.response) {
            return 'Server unavailable. Check that the backend is running.';
        }
        if (err.response.status === 403) {
            return "You don't have permission for this action.";
        }
    }
    return fallback;
};

export default getErrorMessage;
