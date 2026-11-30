export interface StudentResponse {
    id: number;
    name: string;
    roomNumber: string;
    email: string;
}

export interface CreateStudentRequest {
    name: string;
    roomNumber: string;
    email: string;
}