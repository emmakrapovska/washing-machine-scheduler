import axiosInstance from '../axios/axios.ts';
import type { StudentResponse, CreateStudentRequest } from './types/student.ts';

const studentApi = {
    findAll: async () => {
        return await axiosInstance.get<StudentResponse[]>('/students');
    },
    findById: async (id: number) => {
        return await axiosInstance.get<StudentResponse>(`/students/${id}`);
    },
    create: async (data: CreateStudentRequest) => {
        return await axiosInstance.post<StudentResponse>('/students', data);
    },
    update: async (id: number, data: CreateStudentRequest) => {
        return await axiosInstance.put<StudentResponse>(`/students/${id}`, data);
    },
    delete: async (id: number) => {
        return await axiosInstance.delete<StudentResponse>(`/students/${id}`);
    },
};

export default studentApi;