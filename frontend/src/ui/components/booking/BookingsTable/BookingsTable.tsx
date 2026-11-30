import { Box, Button, Chip, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import type { BookingResponse } from '../../../../api/types/booking.ts';
import useNow from '../../../../hooks/useNow.ts';
import { bookingStatusColor, bookingStatusLabel, formatDateTime, MINUTES_TO_CONFIRM } from '../../../../utils/labels.ts';

interface BookingsTableProps {
    bookings: BookingResponse[];
    loadingId: number | null;
    showStudent?: boolean;
    onConfirm?: (id: number) => void;
    onCancel: (id: number) => void;
    onDelete?: (booking: BookingResponse) => void;
}

const confirmDeadline = (booking: BookingResponse) =>
    new Date(booking.startTime).getTime() + MINUTES_TO_CONFIRM * 60 * 1000;

const BookingsTable = ({ bookings, loadingId, showStudent, onConfirm, onCancel, onDelete }: BookingsTableProps) => {
    const now = useNow();

    return (
        <TableContainer component={Paper} variant='outlined'>
            <Table>
                <TableHead>
                    <TableRow>
                        {showStudent && <TableCell>Student</TableCell>}
                        <TableCell>Machine</TableCell>
                        <TableCell>Start</TableCell>
                        <TableCell>End</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell align='right'>Actions</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {bookings.map((booking) => {
                        const canConfirm = onConfirm && booking.status === 'CREATED' && now <= confirmDeadline(booking);
                        const canCancel = (booking.status === 'CREATED' || booking.status === 'APPROVED')
                            && new Date(booking.endTime).getTime() > now;
                        const busy = loadingId === booking.id;

                        return (
                            <TableRow key={booking.id} hover>
                                {showStudent && <TableCell>{booking.studentName}</TableCell>}
                                <TableCell>{booking.machineLocation}</TableCell>
                                <TableCell>{formatDateTime(booking.startTime)}</TableCell>
                                <TableCell>{formatDateTime(booking.endTime)}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={bookingStatusLabel[booking.status]}
                                        color={bookingStatusColor[booking.status]}
                                        size='small'
                                    />
                                    {canConfirm && (
                                        <Typography variant='caption' color='text.secondary' sx={{ display: 'block', mt: 0.5 }}>
                                            Confirm by {new Date(confirmDeadline(booking)).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                                        </Typography>
                                    )}
                                </TableCell>
                                <TableCell align='right'>
                                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                                        {canConfirm && (
                                            <Button size='small' variant='contained' color='success' disabled={busy} onClick={() => onConfirm(booking.id)}>
                                                Confirm
                                            </Button>
                                        )}
                                        {canCancel && (
                                            <Button size='small' color='error' variant='outlined' disabled={busy} onClick={() => onCancel(booking.id)}>
                                                Cancel
                                            </Button>
                                        )}
                                        {onDelete && (
                                            <Button size='small' color='inherit' disabled={busy} onClick={() => onDelete(booking)}>
                                                Delete
                                            </Button>
                                        )}
                                    </Box>
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default BookingsTable;
