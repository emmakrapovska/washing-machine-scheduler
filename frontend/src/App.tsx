import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import AuthProvider from './providers/authProvider.tsx';
import SnackbarProvider from './providers/snackbarProvider.tsx';
import ProtectedRoute from './ui/components/routing/ProtectedRoute/ProtectedRoute.tsx';
import PublicRoute from './ui/components/routing/PublicRoute/PublicRoute.tsx';
import LoginPage from './ui/pages/auth/LoginPage/LoginPage.tsx';
import RegisterPage from './ui/pages/auth/RegisterPage/RegisterPage.tsx';
import MachinesPage from './ui/pages/machines/MachinesPage/MachinesPage.tsx';
import MyBookingsPage from './ui/pages/booking/MyBookingsPage/MyBookingsPage.tsx';
import AdminBookingsPage from './ui/pages/admin/AdminBookingsPage/AdminBookingsPage.tsx';
import StudentsPage from './ui/pages/admin/StudentsPage/StudentsPage.tsx';
import NotFoundPage from './ui/pages/NotFoundPage/NotFoundPage.tsx';

const App = () => {
    return (
        <BrowserRouter>
            <SnackbarProvider>
                <AuthProvider>
                    <Routes>
                        <Route element={<PublicRoute />}>
                            <Route path="/login" element={<LoginPage />} />
                            <Route path="/register" element={<RegisterPage />} />
                        </Route>

                        <Route element={<ProtectedRoute />}>
                            <Route path="/machines" element={<MachinesPage />} />
                        </Route>

                        <Route element={<ProtectedRoute role="STUDENT" />}>
                            <Route path="/my-bookings" element={<MyBookingsPage />} />
                        </Route>

                        <Route element={<ProtectedRoute role="ADMIN" />}>
                            <Route path="/admin/bookings" element={<AdminBookingsPage />} />
                            <Route path="/admin/students" element={<StudentsPage />} />
                        </Route>

                        <Route path="/" element={<Navigate to="/machines" replace />} />
                        <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                </AuthProvider>
            </SnackbarProvider>
        </BrowserRouter>
    );
};

export default App;
