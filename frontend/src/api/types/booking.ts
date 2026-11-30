export type BookingStatus = 'CREATED' | 'APPROVED' | 'FINISHED_SUCCESSFULLY' | 'CANCELED' | 'FAILED';

export interface BookingResponse {
    id: number;
    machineId: number;
    machineLocation: string;
    studentId: number;
    studentName: string;
    startTime: string;
    endTime: string;
    status: BookingStatus;
}

export interface CreateBookingRequest {
    machineId: number;
    studentId: number;
    startTime: string;
}