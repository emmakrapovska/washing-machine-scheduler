import { useMemo } from 'react';
import { Box, Button, Card, CardContent, Typography } from '@mui/material';
import { useNavigate } from 'react-router';
import useMyBookings from '../../../../hooks/useMyBookings.ts';
import useBookingActions from '../../../../hooks/useBookingActions.ts';
import useNow from '../../../../hooks/useNow.ts';
import BookingsTable from '../../../components/booking/BookingsTable/BookingsTable.tsx';
import EmptyState from '../../../components/common/EmptyState/EmptyState.tsx';
import Loading from '../../../components/common/Loading/Loading.tsx';
import PageHeader from '../../../components/common/PageHeader/PageHeader.tsx';
import { ACTIVE_BOOKING_STATUSES, MAX_BOOKINGS_PER_WEEK } from '../../../../utils/labels.ts';
import { startOfWeek } from '../../../../utils/date.ts';

const StatCard = ({ label, value }: { label: string; value: string | number }) => (
    <Card sx={{ flex: '1 1 180px' }}>
        <CardContent>
            <Typography variant='body2' color='text.secondary'>{label}</Typography>
            <Typography variant='h5' sx={{ fontWeight: 700 }}>{value}</Typography>
        </CardContent>
    </Card>
);

const MyBookingsPage = () => {
    const navigate = useNavigate();
    const { bookings, loading, refetch } = useMyBookings();
    const { confirm, cancel, loadingId } = useBookingActions(refetch);
    const now = useNow();

    const stats = useMemo(() => {
        const weekStart = startOfWeek(new Date(now)).getTime();
        const weekEnd = weekStart + 7 * 24 * 60 * 60 * 1000;
        const active = bookings.filter((b) => ACTIVE_BOOKING_STATUSES.includes(b.status));
        return {
            thisWeek: active.filter((b) => {
                const start = new Date(b.startTime).getTime();
                return start >= weekStart && start < weekEnd;
            }).length,
            upcoming: active.filter((b) => new Date(b.endTime).getTime() > now).length,
            failed: bookings.filter((b) => b.status === 'FAILED').length,
        };
    }, [bookings, now]);

    if (loading) {
        return <Loading />;
    }

    return (
        <>
            <PageHeader
                title='My bookings'
                action={<Button variant='contained' onClick={() => navigate('/machines')}>New booking</Button>}
            />

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 3 }}>
                <StatCard label='This week' value={`${stats.thisWeek} / ${MAX_BOOKINGS_PER_WEEK}`} />
                <StatCard label='Upcoming' value={stats.upcoming} />
                <StatCard label='No-shows' value={stats.failed} />
            </Box>

            {bookings.length === 0 ? (
                <EmptyState
                    title='No bookings yet'
                    description='Pick a machine and book your first slot.'
                    action={<Button variant='outlined' onClick={() => navigate('/machines')}>Browse machines</Button>}
                />
            ) : (
                <BookingsTable
                    bookings={bookings}
                    loadingId={loadingId}
                    onConfirm={confirm}
                    onCancel={cancel}
                />
            )}
        </>
    );
};

export default MyBookingsPage;
