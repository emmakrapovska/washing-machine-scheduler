import type { BookingStatus } from '../api/types/booking.ts';
import type { MachineStatus, MachineType } from '../api/types/machine.ts';

export const machineTypeLabel: Record<MachineType, string> = {
    WASHER: 'Washer',
    DRYER: 'Dryer',
};

export const machineStatusLabel: Record<MachineStatus, string> = {
    WORKING: 'Working',
    OUT_OF_ORDER: 'Out of order',
};

export const bookingStatusLabel: Record<BookingStatus, string> = {
    CREATED: 'Pending',
    APPROVED: 'Confirmed',
    FINISHED_SUCCESSFULLY: 'Completed',
    CANCELED: 'Canceled',
    FAILED: 'No-show',
};

export const bookingStatusColor: Record<BookingStatus, 'default' | 'success' | 'error' | 'warning' | 'info'> = {
    CREATED: 'warning',
    APPROVED: 'success',
    FINISHED_SUCCESSFULLY: 'info',
    CANCELED: 'default',
    FAILED: 'error',
};

export const ACTIVE_BOOKING_STATUSES: BookingStatus[] = ['CREATED', 'APPROVED'];

// Rules from the backend (BookingServiceImpl)
export const SLOT_DURATION_HOURS = 1;
export const MAX_BOOKINGS_PER_WEEK = 2;
export const MINUTES_TO_CONFIRM = 15;

export const formatDateTime = (value: string) =>
    new Date(value).toLocaleString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
