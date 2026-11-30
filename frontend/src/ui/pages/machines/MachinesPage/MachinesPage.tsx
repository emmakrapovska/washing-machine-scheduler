import { useMemo, useState } from 'react';
import { Button, Grid, ToggleButton, ToggleButtonGroup } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import useAuth from '../../../../hooks/useAuth.ts';
import useMachines from '../../../../hooks/useMachines.ts';
import useBookings from '../../../../hooks/useBookings.ts';
import useMachineActions from '../../../../hooks/useMachineActions.ts';
import BookingDialog from '../../../components/machines/BookingDialog/BookingDialog.tsx';
import MachineCard from '../../../components/machines/MachineCard/MachineCard.tsx';
import MachineFormDialog from '../../../components/machines/MachineFormDialog/MachineFormDialog.tsx';
import ConfirmDialog from '../../../components/common/ConfirmDialog/ConfirmDialog.tsx';
import EmptyState from '../../../components/common/EmptyState/EmptyState.tsx';
import Loading from '../../../components/common/Loading/Loading.tsx';
import PageHeader from '../../../components/common/PageHeader/PageHeader.tsx';
import type { MachineResponse, MachineType } from '../../../../api/types/machine.ts';
import type { BookingResponse } from '../../../../api/types/booking.ts';
import { ACTIVE_BOOKING_STATUSES } from '../../../../utils/labels.ts';
import { isBetween } from '../../../../utils/date.ts';
import useNow from '../../../../hooks/useNow.ts';

type TypeFilter = 'ALL' | MachineType;

const MachinesPage = () => {
    const { user } = useAuth();
    const isAdmin = user?.role === 'ADMIN';

    const { machines, loading, refetch } = useMachines();
    const { bookings, refetch: refetchBookings } = useBookings();

    const [typeFilter, setTypeFilter] = useState<TypeFilter>('ALL');
    const [bookingMachine, setBookingMachine] = useState<MachineResponse | null>(null);
    const [formOpen, setFormOpen] = useState(false);
    const [editingMachine, setEditingMachine] = useState<MachineResponse | null>(null);
    const [deletingMachine, setDeletingMachine] = useState<MachineResponse | null>(null);

    const machineActions = useMachineActions(refetch);
    const now = useNow();

    // active bookings that haven't ended yet, grouped by machine
    const activeByMachine = useMemo(() => {
        const map = new Map<number, BookingResponse[]>();
        bookings
            .filter((b) => ACTIVE_BOOKING_STATUSES.includes(b.status) && new Date(b.endTime).getTime() > now)
            .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
            .forEach((b) => map.set(b.machineId, [...(map.get(b.machineId) ?? []), b]));
        return map;
    }, [bookings, now]);

    const visibleMachines = machines.filter((m) => typeFilter === 'ALL' || m.machineType === typeFilter);

    const openCreate = () => {
        setEditingMachine(null);
        setFormOpen(true);
    };

    const openEdit = (machine: MachineResponse) => {
        setEditingMachine(machine);
        setFormOpen(true);
    };

    const handleFormSubmit = async (data: Parameters<typeof machineActions.create>[0]) => {
        const ok = editingMachine
            ? await machineActions.update(editingMachine.id, data)
            : await machineActions.create(data);
        if (ok) {
            setFormOpen(false);
        }
    };

    const handleDelete = async () => {
        if (!deletingMachine) {
            return;
        }
        await machineActions.remove(deletingMachine.id);
        setDeletingMachine(null);
    };

    if (loading) {
        return <Loading />;
    }

    return (
        <>
            <PageHeader
                title='Machines'
                subtitle={isAdmin ? 'Manage the dorm machines' : 'Pick a machine and book a slot'}
                action={isAdmin && (
                    <Button variant='contained' startIcon={<AddIcon />} onClick={openCreate}>
                        Add machine
                    </Button>
                )}
            />

            <ToggleButtonGroup
                exclusive
                size='small'
                value={typeFilter}
                onChange={(_, value: TypeFilter | null) => value && setTypeFilter(value)}
                sx={{ mb: 3, bgcolor: 'background.paper' }}
            >
                <ToggleButton value='ALL'>All</ToggleButton>
                <ToggleButton value='WASHER'>Washers</ToggleButton>
                <ToggleButton value='DRYER'>Dryers</ToggleButton>
            </ToggleButtonGroup>

            {visibleMachines.length === 0 ? (
                <EmptyState
                    title='No machines'
                    description={isAdmin ? 'Add the first machine.' : 'No machines have been added yet.'}
                />
            ) : (
                <Grid container spacing={2}>
                    {visibleMachines.map((machine) => {
                        const active = activeByMachine.get(machine.id) ?? [];
                        return (
                            <Grid key={machine.id} size={{ xs: 12, sm: 6, md: 4 }}>
                                <MachineCard
                                    machine={machine}
                                    isAdmin={isAdmin}
                                    busyNow={active.some((b) => isBetween(now, b.startTime, b.endTime))}
                                    upcomingCount={active.length}
                                    onBook={() => setBookingMachine(machine)}
                                    onEdit={() => openEdit(machine)}
                                    onDelete={() => setDeletingMachine(machine)}
                                />
                            </Grid>
                        );
                    })}
                </Grid>
            )}

            <BookingDialog
                machine={bookingMachine}
                takenSlots={bookingMachine ? activeByMachine.get(bookingMachine.id) ?? [] : []}
                open={bookingMachine !== null}
                onClose={() => setBookingMachine(null)}
                onBooked={refetchBookings}
            />

            {formOpen && (
                <MachineFormDialog
                    key={editingMachine?.id ?? 'new'}
                    open={formOpen}
                    machine={editingMachine}
                    loading={machineActions.loading}
                    onClose={() => setFormOpen(false)}
                    onSubmit={handleFormSubmit}
                />
            )}

            <ConfirmDialog
                open={deletingMachine !== null}
                title='Delete machine'
                message={`Are you sure you want to delete the machine "${deletingMachine?.location}"?`}
                confirmLabel='Delete'
                loading={machineActions.loading}
                onConfirm={handleDelete}
                onClose={() => setDeletingMachine(null)}
            />
        </>
    );
};

export default MachinesPage;
