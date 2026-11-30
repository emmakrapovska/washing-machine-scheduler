import type { JwtPayload } from 'jwt-decode';

export type Role = 'STUDENT' | 'ADMIN';

export interface RegisterRequest {
    username: string;
    email: string;
    password: string;
    name: string;
    roomNumber: string;
}

export interface RegisterResponse {
    id: number;
    username: string;
    email: string;
    role: Role;
}

export interface LoginRequest {
    username: string;
    password: string;
}

export interface LoginResponse {
    token: string;
}

export interface UserPayload extends JwtPayload {
    role: Role;
    userId: number;
    studentId?: number;
}