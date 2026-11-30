import { Box, Container, Paper, Typography } from '@mui/material';
import LocalLaundryServiceIcon from '@mui/icons-material/LocalLaundryService';
import * as React from 'react';

interface AuthLayoutProps {
    title: string;
    subtitle: string;
    children: React.ReactNode;
}

const AuthLayout = ({ title, subtitle, children }: AuthLayoutProps) => {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                py: 4,
                background: 'linear-gradient(135deg, #1565c0 0%, #00897b 100%)',
            }}
        >
            <Container maxWidth='sm'>
                <Paper elevation={6} sx={{ p: { xs: 3, sm: 5 } }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                        <Box
                            sx={{
                                width: 56, height: 56, borderRadius: '50%',
                                display: 'grid', placeItems: 'center',
                                bgcolor: 'primary.main', color: 'common.white', mb: 1.5,
                            }}
                        >
                            <LocalLaundryServiceIcon fontSize='large' />
                        </Box>
                        <Typography variant='h5' sx={{ fontWeight: 700 }}>{title}</Typography>
                        <Typography color='text.secondary' sx={{ textAlign: 'center' }}>{subtitle}</Typography>
                    </Box>
                    {children}
                </Paper>
            </Container>
        </Box>
    );
};

export default AuthLayout;
