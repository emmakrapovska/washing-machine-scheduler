import axiosInstance from '../axios/axios.ts';
import type { RegisterRequest, RegisterResponse, LoginRequest, LoginResponse } from './types/user.ts';

const userApi = {
  register: async (data: RegisterRequest) => {
    return await axiosInstance.post<RegisterResponse>('/auth/register', data);
  },
  login: async (data: LoginRequest) => {
    return await axiosInstance.post<LoginResponse>('/auth/login', data);
  },
  me: async () => {
    return await axiosInstance.get<RegisterResponse>('/auth/me');
  },
};

export default userApi;