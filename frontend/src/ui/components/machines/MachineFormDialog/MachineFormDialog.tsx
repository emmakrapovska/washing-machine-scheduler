import { useState } from 'react';
import * as React from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField } from '@mui/material';
import type { CreateMachineRequest, MachineResponse, MachineStatus, MachineType } from '../../../../api/types/machine.ts';
import { machineStatusLabel, machineTypeLabel } from '../../../../utils/labels.ts';

interface MachineFormDialogProps {
    open: boolean;
    machine: MachineResponse | null;
    loading: boolean;
    onClose: () => void;
    onSubmit: (data: CreateMachineRequest) => void;
}

const emptyForm: CreateMachineRequest = {
    machineType: 'WASHER',
    location: '',
    status: 'WORKING',
};

const toForm = (machine: MachineResponse | null): CreateMachineRequest =>
    machine
        ? { machineType: machine.machineType, location: machine.location, status: machine.status }
        : emptyForm;

// Used for both creating (machine = null) and editing
const MachineFormDialog = ({ open, machine, loading, onClose, onSubmit }: MachineFormDialogProps) => {
    const [formData, setFormData] = useState<CreateMachineRequest>(() => toForm(machine));

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        onSubmit({ ...formData, location: formData.location.trim() });
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth='xs'>
            <form onSubmit={handleSubmit}>
                <DialogTitle>{machine ? 'Edit machine' : 'New machine'}</DialogTitle>
                <DialogContent>
                    <TextField
                        select
                        fullWidth
                        label='Type'
                        name='machineType'
                        margin='normal'
                        value={formData.machineType}
                        onChange={handleChange}
                    >
                        {(Object.keys(machineTypeLabel) as MachineType[]).map((type) => (
                            <MenuItem key={type} value={type}>{machineTypeLabel[type]}</MenuItem>
                        ))}
                    </TextField>
                    <TextField
                        fullWidth
                        required
                        label='Location'
                        name='location'
                        margin='normal'
                        placeholder='e.g. Block A, basement'
                        value={formData.location}
                        onChange={handleChange}
                    />
                    <TextField
                        select
                        fullWidth
                        label='Status'
                        name='status'
                        margin='normal'
                        value={formData.status}
                        onChange={handleChange}
                    >
                        {(Object.keys(machineStatusLabel) as MachineStatus[]).map((status) => (
                            <MenuItem key={status} value={status}>{machineStatusLabel[status]}</MenuItem>
                        ))}
                    </TextField>
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose}>Cancel</Button>
                    <Button type='submit' variant='contained' disabled={loading || !formData.location.trim()}>
                        {loading ? 'Saving...' : 'Save'}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
};

export default MachineFormDialog;
