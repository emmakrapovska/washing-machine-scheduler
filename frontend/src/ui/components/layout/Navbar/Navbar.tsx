import { AppBar, Toolbar, Typography, Button, Box, Chip } from '@mui/material';
import LocalLaundryServiceIcon from '@mui/icons-material/LocalLaundryService';
import LogoutIcon from '@mui/icons-material/Logout';
import { NavLink, useNavigate } from 'react-router';
import useAuth from '../../../../hooks/useAuth.ts';

interface NavItem {
    label: string;
    to: string;
}

const studentLinks: NavItem[] = [
    { label: 'Machines', to: '/machines' },
    { label: 'My bookings', to: '/my-bookings' },
];

const adminLinks: NavItem[] = [
    { label: 'Machines', to: '/machines' },
    { label: 'All bookings', to: '/admin/bookings' },
    { label: 'Students', to: '/admin/students' },
];

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const links = user?.role === 'ADMIN' ? adminLinks : studentLinks;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <AppBar position='sticky' elevation={0}>
            <Toolbar sx={{ gap: 1, flexWrap: 'wrap' }}>
                <LocalLaundryServiceIcon />
                <Typography variant='h6' sx={{ fontWeight: 700, flexGrow: 1, display: { xs: 'none', sm: 'block' } }}>
                    SpinSlot
                </Typography>
                <Box sx={{ flexGrow: { xs: 1, sm: 0 } }} />

                <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
                    {links.map((link) => (
                        <Button
                            key={link.to}
                            component={NavLink}
                            to={link.to}
                            color='inherit'
                            sx={{
                                opacity: 0.8,
                                '&.active': { opacity: 1, bgcolor: 'rgba(255,255,255,0.15)' },
                            }}
                        >
                            {link.label}
                        </Button>
                    ))}
                    {user && (
                        <Chip
                            label={`${user.sub} · ${user.role === 'ADMIN' ? 'Admin' : 'Student'}`}
                            size='small'
                            sx={{ mx: 1, color: 'inherit', bgcolor: 'rgba(255,255,255,0.15)', display: { xs: 'none', md: 'flex' } }}
                        />
                    )}
                    <Button color='inherit' onClick={handleLogout} startIcon={<LogoutIcon />}>
                        Log out
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;
