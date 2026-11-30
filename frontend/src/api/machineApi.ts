import axiosInstance from '../axios/axios.ts';
import type { MachineResponse, CreateMachineRequest } from './types/machine.ts';

const machineApi = {
    findAll: async () => {
        return await axiosInstance.get<MachineResponse[]>('/machines');
    },
    findById: async (id: number) => {
        return await axiosInstance.get<MachineResponse>(`/machines/${id}`);
    },
    create: async (data: CreateMachineRequest) => {
        return await axiosInstance.post<MachineResponse>('/machines', data);
    },
    update: async (id: number, data: CreateMachineRequest) => {
        return await axiosInstance.put<MachineResponse>(`/machines/${id}`, data);
    },
    delete: async (id: number) => {
        return await axiosInstance.delete<MachineResponse>(`/machines/${id}`);
    },
};

export default machineApi;