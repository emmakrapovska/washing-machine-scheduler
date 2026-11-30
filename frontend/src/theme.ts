import { createTheme } from '@mui/material';

const theme = createTheme({
    palette: {
        primary: { main: '#1565c0' },
        secondary: { main: '#00897b' },
        background: { default: '#f4f6fa' },
    },
    shape: { borderRadius: 10 },
    components: {
        MuiButton: {
            defaultProps: { disableElevation: true },
            styleOverrides: { root: { textTransform: 'none', fontWeight: 600 } },
        },
        MuiCard: {
            defaultProps: { variant: 'outlined' },
        },
    },
});

export default theme;
