import axiosInstance from '../axios/axios.ts';
import type { BookingResponse, CreateBookingRequest } from './types/booking.ts';

const bookingApi = {
    findAll: async () => {
        return await axiosInstance.get<BookingResponse[]>('/bookings');
    },
    findById: async (id: number) => {
        return await axiosInstance.get<BookingResponse>(`/bookings/${id}`);
    },
    create: async (data: CreateBookingRequest) => {
        return await axiosInstance.post<BookingResponse>('/bookings', data);
    },
    confirm: async (id: number) => {
        return await axiosInstance.post<BookingResponse>(`/bookings/${id}/confirm`);
    },
    cancel: async (id: number) => {
        return await axiosInstance.post<BookingResponse>(`/bookings/${id}/cancel`);
    },
    delete: async (id: number) => {
        return await axiosInstance.delete<BookingResponse>(`/bookings/${id}`);
    },
};

export default bookingApi;
