import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '@/services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    const fetchUser = useCallback(async () => {
        if (!token) { setLoading(false); return; }
        try {
            const res = await api.get('/auth/user');
            setUser(res.data.data);
        } catch {
            setToken(null);
            localStorage.removeItem('token');
        } finally {
            setLoading(false);
        }
    }, [token]);

    useEffect(() => { fetchUser(); }, [fetchUser]);

    const login = async (email, password) => {
        const res = await api.post('/auth/login', { email, password });
        return res.data;
    };

    const register = async (data) => {
        const res = await api.post('/auth/register', data);
        return res.data;
    };

    const verifyEmail = async (token) => {
        const res = await api.post('/auth/verify-email', { token });
        return res.data;
    };

    const resendVerification = async (email) => {
        const res = await api.post('/auth/resend-verification', { email });
        return res.data;
    };

    const verifyOtp = async (email, otp) => {
        const res = await api.post('/auth/verify-otp', { email, otp });
        const { token: newToken, user: userData } = res.data.data;
        setToken(newToken);
        setUser(userData);
        localStorage.setItem('token', newToken);
        return res.data;
    };

    const resendOtp = async (email) => {
        const res = await api.post('/auth/resend-otp', { email });
        return res.data;
    };

    const logout = async () => {
        try { await api.post('/auth/logout'); } catch { /* ignore */ }
        setToken(null);
        setUser(null);
        localStorage.removeItem('token');
    };

    return (
        <AuthContext.Provider value={{
            user, token, loading,
            login, register, verifyEmail, resendVerification, verifyOtp, resendOtp, logout,
            isSuperAdmin: user?.role === 'super_admin',
            isOrganizer: user?.role === 'organizer',
            isUser: user?.role === 'user',
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}

export default AuthContext;
