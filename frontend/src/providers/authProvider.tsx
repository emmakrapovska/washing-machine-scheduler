import { jwtDecode } from 'jwt-decode';
import { useCallback, useMemo, useState } from 'react';
import AuthContext from '../contexts/authContext.ts';
import * as React from 'react';
import type { UserPayload } from '../api/types/user.ts';

const tryDecode = (jwtToken: string): UserPayload | null => {
    try {
        const payload = jwtDecode<UserPayload>(jwtToken);
        // expired token = no logged-in user
        if (payload.exp && payload.exp * 1000 < Date.now()) {
            return null;
        }
        return payload;
    } catch {
        return null;
    }
};

const initializeUser = (): UserPayload | null => {
    const jwtToken = localStorage.getItem('token');
    const payload = jwtToken ? tryDecode(jwtToken) : null;
    if (jwtToken && !payload) {
        localStorage.removeItem('token');
    }
    return payload;
};

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<UserPayload | null>(initializeUser);

    const login = useCallback((jwtToken: string) => {
        const payload = tryDecode(jwtToken);
        if (!payload) {
            throw new Error('Invalid session token.');
        }
        localStorage.setItem('token', jwtToken);
        setUser(payload);
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem('token');
        setUser(null);
    }, []);

    const value = useMemo(() => ({
        user,
        isLoggedIn: !!user,
        login,
        logout
    }), [user, login, logout]);

    return (
        <AuthContext value={value}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;