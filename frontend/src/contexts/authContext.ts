import { createContext } from 'react';
import type { UserPayload } from '../api/types/user.ts';

export interface AuthContextType {
    user: UserPayload | null;
    isLoggedIn: boolean;
    login: (jwtToken: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    isLoggedIn: false,
    login: () => {},
    logout: () => {},
});

export default AuthContext;