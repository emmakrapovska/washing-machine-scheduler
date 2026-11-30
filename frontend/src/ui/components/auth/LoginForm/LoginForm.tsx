import { Box, Button, Link, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import * as React from 'react';
import { Link as RouterLink } from 'react-router';
import useLogin from '../../../../hooks/useLogin.ts';
import AuthLayout from '../AuthLayout/AuthLayout.tsx';

interface FormData {
    username: string;
    password: string;
}

const initialFormData: FormData = {
    username: '',
    password: ''
};

const LoginForm = () => {
    const [formData, setFormData] = useState<FormData>(initialFormData);

    const { login, loading } = useLogin();

    const handleChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        await login(formData);
    };

    return (
        <AuthLayout title='Welcome to SpinSlot' subtitle='Book a washer or dryer in your dorm'>
            <Box component='form' onSubmit={handleSubmit}>
                <TextField
                    fullWidth
                    label='Username'
                    name='username'
                    margin='normal'
                    autoComplete='username'
                    autoFocus
                    required
                    value={formData.username}
                    onChange={handleChange}
                />
                <TextField
                    fullWidth
                    label='Password'
                    name='password'
                    type='password'
                    margin='normal'
                    autoComplete='current-password'
                    required
                    value={formData.password}
                    onChange={handleChange}
                />
                <Button
                    fullWidth
                    size='large'
                    variant='contained'
                    type='submit'
                    sx={{ mt: 2 }}
                    disabled={loading}
                >
                    {loading ? 'Signing in...' : 'Sign in'}
                </Button>
                <Typography color='text.secondary' sx={{ textAlign: 'center', mt: 3 }}>
                    Don't have an account?{' '}
                    <Link component={RouterLink} to='/register' sx={{ fontWeight: 600 }}>Sign up</Link>
                </Typography>
            </Box>
        </AuthLayout>
    );
};

export default LoginForm;
