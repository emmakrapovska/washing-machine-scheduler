import { Box, Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router';

const NotFoundPage = () => {
    const navigate = useNavigate();

    return (
        <Box sx={{ textAlign: 'center', mt: 12, px: 2 }}>
            <Typography variant='h2' color='primary' sx={{ fontWeight: 700 }}>404</Typography>
            <Typography variant='h6' sx={{ mb: 3 }}>Page not found</Typography>
            <Button variant='contained' onClick={() => navigate('/')}>Go home</Button>
        </Box>
    );
};

export default NotFoundPage;
