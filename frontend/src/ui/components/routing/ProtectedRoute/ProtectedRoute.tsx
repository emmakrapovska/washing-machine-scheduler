import { Navigate, Outlet } from 'react-router';
import { Box, Container } from '@mui/material';
import useAuth from '../../../../hooks/useAuth.ts';
import Navbar from '../../layout/Navbar/Navbar.tsx';
import type { Role } from '../../../../api/types/user.ts';

const ProtectedRoute = ({ role }: { role?: Role }) => {
    const { user } = useAuth();

    if (user === null) {
        return <Navigate to='/login' replace />;
    }

    if (role && user.role !== role) {
        return <Navigate to='/machines' replace />;
    }

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
            <Navbar />
            <Container sx={{ py: 4 }}>
                <Outlet />
            </Container>
        </Box>
    );
};

export default ProtectedRoute;
