import { useMemo, useState } from 'react';
import {
    Dialog, DialogTitle, DialogContent, DialogActions,
    Button, TextField, Alert, Typography, List, ListItem, ListItemText, Box
} from '@mui/material';
import useCreateBooking from '../../../../hooks/useCreateBooking.ts';
import useAuth from '../../../../hooks/useAuth.ts';
import useNow from '../../../../hooks/useNow.ts';
import type { MachineResponse } from '../../../../api/types/machine.ts';
import type { BookingResponse } from '../../../../api/types/booking.ts';
import { machineTypeLabel, formatDateTime, MAX_BOOKINGS_PER_WEEK, MINUTES_TO_CONFIRM, SLOT_DURATION_HOURS } from '../../../../utils/labels.ts';
import { overlaps, toLocalInputValue } from '../../../../utils/date.ts';

interface BookingDialogProps {
    machine: MachineResponse | null;
    // active upcoming bookings for this machine
    takenSlots: BookingResponse[];
    open: boolean;
    onClose: () => void;
    onBooked: () => void;
}

const BookingDialog = ({ machine, takenSlots, open, onClose, onBooked }: BookingDialogProps) => {
    const [startTime, setStartTime] = useState('');
    const { user } = useAuth();
    const now = useNow();

    const handleClose = () => {
        setStartTime('');
        onClose();
    };

    const { createBooking, loading } = useCreateBooking(() => {
        onBooked();
        handleClose();
    });

    const conflict = useMemo(() => {
        if (!startTime) {
            return null;
        }
        const start = new Date(startTime);
        const end = new Date(start.getTime() + SLOT_DURATION_HOURS * 60 * 60 * 1000);
        return takenSlots.find((b) => overlaps(start, end, new Date(b.startTime), new Date(b.endTime))) ?? null;
    }, [startTime, takenSlots]);

    const isInPast = startTime !== '' && new Date(startTime).getTime() <= now;

    const handleSubmit = async () => {
        if (!machine || !user?.studentId || !startTime) {
            return;
        }

        await createBooking({
            machineId: machine.id,
            studentId: user.studentId,
            startTime: startTime,
        });
    };

    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth='sm'>
            <DialogTitle>
                Book: {machine && machineTypeLabel[machine.machineType]} – {machine?.location}
            </DialogTitle>
            <DialogContent>
                <Alert severity='info' sx={{ mb: 2 }}>
                    Each slot lasts {SLOT_DURATION_HOURS} hour. You can have at most {MAX_BOOKINGS_PER_WEEK} active
                    bookings per week. You must confirm attendance within {MINUTES_TO_CONFIRM} minutes of the
                    start time, otherwise the booking is automatically forfeited.
                </Alert>

                {!user?.studentId && (
                    <Alert severity='warning' sx={{ mb: 2 }}>
                        Your account isn't linked to a student, so you can't make bookings.
                    </Alert>
                )}

                <TextField
                    fullWidth
                    type='datetime-local'
                    label='Slot start'
                    margin='normal'
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    slotProps={{
                        inputLabel: { shrink: true },
                        htmlInput: { min: toLocalInputValue(new Date(now)) },
                    }}
                    error={isInPast || conflict !== null}
                    helperText={
                        isInPast
                            ? 'The slot must be in the future'
                            : conflict
                                ? `Overlaps with the slot at ${formatDateTime(conflict.startTime)}`
                                : ' '
                    }
                    required
                />

                <Box sx={{ mt: 1 }}>
                    <Typography variant='subtitle2' gutterBottom>Booked slots</Typography>
                    {takenSlots.length === 0 ? (
                        <Typography variant='body2' color='text.secondary'>No booked slots – the machine is free.</Typography>
                    ) : (
                        <List dense disablePadding sx={{ maxHeight: 180, overflowY: 'auto' }}>
                            {takenSlots.map((b) => (
                                <ListItem key={b.id} disableGutters>
                                    <ListItemText
                                        primary={`${formatDateTime(b.startTime)} – ${new Date(b.endTime).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`}
                                    />
                                </ListItem>
                            ))}
                        </List>
                    )}
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose}>Cancel</Button>
                <Button
                    variant='contained'
                    onClick={handleSubmit}
                    disabled={loading || !startTime || isInPast || conflict !== null || !user?.studentId}
                >
                    {loading ? 'Booking...' : 'Book'}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default BookingDialog;
