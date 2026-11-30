import { useState } from 'react';
import { Box, MenuItem, TextField } from '@mui/material';
import useBookings from '../../../../hooks/useBookings.ts';
import useBookingActions from '../../../../hooks/useBookingActions.ts';
import BookingsTable from '../../../components/booking/BookingsTable/BookingsTable.tsx';
import ConfirmDialog from '../../../components/common/ConfirmDialog/ConfirmDialog.tsx';
import EmptyState from '../../../components/common/EmptyState/EmptyState.tsx';
import Loading from '../../../components/common/Loading/Loading.tsx';
import PageHeader from '../../../components/common/PageHeader/PageHeader.tsx';
import type { BookingResponse, BookingStatus } from '../../../../api/types/booking.ts';
import { bookingStatusLabel } from '../../../../utils/labels.ts';

const AdminBookingsPage = () => {
    const { bookings, loading, refetch } = useBookings();
    const { cancel, remove, loadingId } = useBookingActions(refetch);

    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<BookingStatus | 'ALL'>('ALL');
    const [deleting, setDeleting] = useState<BookingResponse | null>(null);

    const query = search.trim().toLowerCase();
    const visible = bookings.filter((b) =>
        (statusFilter === 'ALL' || b.status === statusFilter)
        && (query === ''
            || b.studentName.toLowerCase().includes(query)
            || b.machineLocation.toLowerCase().includes(query))
    );

    const handleDelete = async () => {
        if (!deleting) {
            return;
        }
        await remove(deleting.id);
        setDeleting(null);
    };

    if (loading) {
        return <Loading />;
    }

    return (
        <>
            <PageHeader title='All bookings' subtitle={`${bookings.length} bookings in total`} />

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 3 }}>
                <TextField
                    size='small'
                    label='Search student or location'
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    sx={{ flex: '1 1 260px', bgcolor: 'background.paper' }}
                />
                <TextField
                    select
                    size='small'
                    label='Status'
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as BookingStatus | 'ALL')}
                    sx={{ minWidth: 180, bgcolor: 'background.paper' }}
                >
                    <MenuItem value='ALL'>All</MenuItem>
                    {(Object.keys(bookingStatusLabel) as BookingStatus[]).map((status) => (
                        <MenuItem key={status} value={status}>{bookingStatusLabel[status]}</MenuItem>
                    ))}
                </TextField>
            </Box>

            {visible.length === 0 ? (
                <EmptyState title='No bookings' description='No bookings match the filter.' />
            ) : (
                <BookingsTable
                    bookings={visible}
                    loadingId={loadingId}
                    showStudent
                    onCancel={cancel}
                    onDelete={setDeleting}
                />
            )}

            <ConfirmDialog
                open={deleting !== null}
                title='Delete booking'
                message={`Are you sure you want to delete ${deleting?.studentName}'s booking? This can't be undone.`}
                confirmLabel='Delete'
                loading={loadingId !== null}
                onConfirm={handleDelete}
                onClose={() => setDeleting(null)}
            />
        </>
    );
};

export default AdminBookingsPage;
