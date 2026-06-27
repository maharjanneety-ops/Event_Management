import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import PublicLayout from '@/layouts/PublicLayout';
import AuthLayout from '@/layouts/AuthLayout';
import DashboardLayout from '@/layouts/DashboardLayout';
import Home from '@/pages/Home';
import Login from '@/pages/auth/Login';
import Register from '@/pages/auth/Register';
import VerifyEmail from '@/pages/auth/VerifyEmail';
import VerifyOTP from '@/pages/auth/VerifyOTP';
import ForgotPassword from '@/pages/auth/ForgotPassword';
import ResetPassword from '@/pages/auth/ResetPassword';
import Dashboard from '@/pages/Dashboard';
import Profile from '@/pages/profile/Profile';
import Settings from '@/pages/settings/Settings';
import BrowseEvents from '@/pages/events/BrowseEvents';
import EventDetails from '@/pages/events/EventDetails';
import MyEvents from '@/pages/events/MyEvents';
import CreateEvent from '@/pages/events/CreateEvent';
import EditEvent from '@/pages/events/EditEvent';
import MyRegistrations from '@/pages/registrations/MyRegistrations';
import Attendees from '@/pages/registrations/Attendees';
import Messages from '@/pages/messages/Messages';
import AdminUsers from '@/pages/admin/AdminUsers';
import AdminEvents from '@/pages/admin/AdminEvents';
import AdminCategories from '@/pages/admin/AdminCategories';
import Reports from '@/pages/admin/Reports';
import ActivityLogs from '@/pages/admin/ActivityLogs';
import LoginLogs from '@/pages/admin/LoginLogs';
import DeviceLogs from '@/pages/admin/DeviceLogs';
import Users from '@/pages/Users';
import MyFavorites from '@/pages/events/MyFavorites';
import PaymentHistory from '@/pages/PaymentHistory';
import CalendarView from '@/pages/Calendar';

function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();
    if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div></div>;
    if (!user) return <Navigate to="/login" replace />;
    return children;
}

function GuestRoute({ children }) {
    const { user, loading } = useAuth();
    if (loading) return null;
    if (user) return <Navigate to="/dashboard" replace />;
    return children;
}

export default function AppRoutes() {
    return (
        <Routes>
            <Route element={<PublicLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/events" element={<BrowseEvents />} />
                <Route path="/events/:id" element={<EventDetails />} />
            </Route>

            <Route element={<AuthLayout />}>
                <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
                <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
                <Route path="/verify-email" element={<VerifyEmail />} />
                <Route path="/verify-otp" element={<VerifyOTP />} />
                <Route path="/forgot-password" element={<GuestRoute><ForgotPassword /></GuestRoute>} />
                <Route path="/reset-password" element={<GuestRoute><ResetPassword /></GuestRoute>} />
            </Route>

            <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout><Dashboard /></DashboardLayout></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><DashboardLayout><Profile /></DashboardLayout></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><DashboardLayout><Settings /></DashboardLayout></ProtectedRoute>} />

            {/* Phase 3 - Events */}
            <Route path="/my-events" element={<ProtectedRoute><DashboardLayout><MyEvents /></DashboardLayout></ProtectedRoute>} />
            <Route path="/my-events/create" element={<ProtectedRoute><DashboardLayout><CreateEvent /></DashboardLayout></ProtectedRoute>} />
            <Route path="/my-events/:id/edit" element={<ProtectedRoute><DashboardLayout><EditEvent /></DashboardLayout></ProtectedRoute>} />

            {/* Phase 4 - Registrations */}
            <Route path="/my-registrations" element={<ProtectedRoute><DashboardLayout><MyRegistrations /></DashboardLayout></ProtectedRoute>} />
            <Route path="/events/:id/attendees" element={<ProtectedRoute><DashboardLayout><Attendees /></DashboardLayout></ProtectedRoute>} />

            {/* Phase 5 - Messages */}
            <Route path="/messages" element={<ProtectedRoute><DashboardLayout><Messages /></DashboardLayout></ProtectedRoute>} />

            {/* New Features */}
            <Route path="/users" element={<ProtectedRoute><DashboardLayout><Users /></DashboardLayout></ProtectedRoute>} />
            <Route path="/my-favorites" element={<ProtectedRoute><DashboardLayout><MyFavorites /></DashboardLayout></ProtectedRoute>} />
            <Route path="/payments/history" element={<ProtectedRoute><DashboardLayout><PaymentHistory /></DashboardLayout></ProtectedRoute>} />
            <Route path="/calendar" element={<ProtectedRoute><DashboardLayout><CalendarView /></DashboardLayout></ProtectedRoute>} />

            {/* Phase 6 - Admin */}
            <Route path="/admin/users" element={<ProtectedRoute><DashboardLayout><AdminUsers /></DashboardLayout></ProtectedRoute>} />
            <Route path="/admin/events" element={<ProtectedRoute><DashboardLayout><AdminEvents /></DashboardLayout></ProtectedRoute>} />
            <Route path="/admin/categories" element={<ProtectedRoute><DashboardLayout><AdminCategories /></DashboardLayout></ProtectedRoute>} />
            <Route path="/admin/reports" element={<ProtectedRoute><DashboardLayout><Reports /></DashboardLayout></ProtectedRoute>} />
            <Route path="/admin/activity-logs" element={<ProtectedRoute><DashboardLayout><ActivityLogs /></DashboardLayout></ProtectedRoute>} />
            <Route path="/admin/login-logs" element={<ProtectedRoute><DashboardLayout><LoginLogs /></DashboardLayout></ProtectedRoute>} />
            <Route path="/admin/device-logs" element={<ProtectedRoute><DashboardLayout><DeviceLogs /></DashboardLayout></ProtectedRoute>} />

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}
