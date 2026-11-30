export type MachineType = 'WASHER' | 'DRYER';
export type MachineStatus = 'WORKING' | 'OUT_OF_ORDER';

export interface MachineResponse {
    id: number;
    machineType: MachineType;
    location: string;
    status: MachineStatus;
}

export interface CreateMachineRequest {
    machineType: MachineType;
    location: string;
    status: MachineStatus;
}