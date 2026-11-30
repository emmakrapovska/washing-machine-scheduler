import { Box, Button, Grid, Link, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import * as React from 'react';
import { Link as RouterLink } from 'react-router';
import useRegister from '../../../../hooks/useRegister.ts';
import AuthLayout from '../AuthLayout/AuthLayout.tsx';

interface FormData {
    name: string;
    roomNumber: string;
    email: string;
    username: string;
    password: string;
}

const initialFormData: FormData = {
    name: '',
    roomNumber: '',
    email: '',
    username: '',
    password: ''
};

const MIN_PASSWORD_LENGTH = 8;

const RegisterForm = () => {
    const [formData, setFormData] = useState<FormData>(initialFormData);

    const { register, loading } = useRegister();

    const passwordTooShort = formData.password.length > 0 && formData.password.length < MIN_PASSWORD_LENGTH;

    const handleChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (passwordTooShort) {
            return;
        }
        await register(formData);
    };

    return (
        <AuthLayout title='Join SpinSlot' subtitle='Create a student account'>
            <Box component='form' onSubmit={handleSubmit}>
                <Grid container columnSpacing={2}>
                    <Grid size={{ xs: 12, sm: 8 }}>
                        <TextField
                            fullWidth label='Full name'
                            name='name'
                            margin='normal'
                            autoComplete='name'
                            required
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField
                            fullWidth label='Room'
                            name='roomNumber'
                            margin='normal'
                            required
                            value={formData.roomNumber}
                            onChange={handleChange}
                        />
                    </Grid>
                </Grid>
                <TextField
                    fullWidth label='Email'
                    name='email'
                    type='email'
                    margin='normal'
                    autoComplete='email'
                    required
                    value={formData.email}
                    onChange={handleChange}
                />
                <TextField
                    fullWidth label='Username'
                    name='username'
                    margin='normal'
                    autoComplete='username'
                    required
                    value={formData.username}
                    onChange={handleChange}
                />
                <TextField
                    fullWidth label='Password'
                    name='password'
                    type='password'
                    margin='normal'
                    autoComplete='new-password'
                    required
                    value={formData.password}
                    onChange={handleChange}
                    error={passwordTooShort}
                    helperText={`At least ${MIN_PASSWORD_LENGTH} characters`}
                />
                <Button fullWidth size='large' variant='contained' type='submit' sx={{ mt: 2 }} disabled={loading || passwordTooShort}>
                    {loading ? 'Signing up...' : 'Sign up'}
                </Button>
                <Typography color='text.secondary' sx={{ textAlign: 'center', mt: 3 }}>
                    Already have an account?{' '}
                    <Link component={RouterLink} to='/login' sx={{ fontWeight: 600 }}>Sign in</Link>
                </Typography>
            </Box>
        </AuthLayout>
    );
};

export default RegisterForm;
