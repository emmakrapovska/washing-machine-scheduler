import { Navigate, Outlet } from 'react-router';
import useAuth from '../../../../hooks/useAuth.ts';

// Login/register are not shown if the user is already logged in
const PublicRoute = () => {
    const { isLoggedIn } = useAuth();

    if (isLoggedIn) {
        return <Navigate to='/machines' replace />;
    }

    return <Outlet />;
};

export default PublicRoute;
