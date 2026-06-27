import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '@/services/api';
import { Lock, Eye, EyeOff, CheckCircle2, XCircle, ArrowLeft, Shield } from 'lucide-react';

export default function ResetPassword() {
    const [searchParams] = useSearchParams();
    const [form, setForm] = useState({ password: '', password_confirmation: '' });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const token = searchParams.get('token') || '';
    const [success, setSuccess] = useState(false);

    const passwordsMatch = form.password && form.password_confirmation && form.password === form.password_confirmation;

    const getPasswordStrength = (pass) => {
        let score = 0;
        if (pass.length >= 8) score++;
        if (/[A-Z]/.test(pass)) score++;
        if (/[a-z]/.test(pass)) score++;
        if (/[0-9]/.test(pass)) score++;
        if (/[^A-Za-z0-9]/.test(pass)) score++;
        return score;
    };
    const strength = getPasswordStrength(form.password);
    const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-emerald-500', 'bg-green-500'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await api.post('/auth/reset-password', { token, email: searchParams.get('email') || '', ...form });
            setSuccess(true);
            setMessage('Password has been reset successfully!');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to reset password. The link may be expired.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade-in">
            {!success ? (
                <>
                    <div className="text-center mb-8">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/20">
                            <Shield className="h-7 w-7 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold">Reset password</h2>
                        <p className="text-muted-foreground mt-1">Choose a new strong password for your account.</p>
                    </div>

                    {error && (
                        <div className="flex items-center gap-2.5 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 px-4 py-3 rounded-xl mb-4 text-sm border border-red-100 dark:border-red-900/50 animate-fade-in">
                            <XCircle className="h-4 w-4 flex-shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium mb-1.5">New Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <input type={showPassword ? 'text' : 'password'} required value={form.password}
                                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                                    className="w-full pl-11 pr-12 py-2.5 rounded-xl border input-ring text-sm bg-background" placeholder="New password" />
                                <button type="button" onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                            {form.password && (
                                <div className="mt-2 space-y-1">
                                    <div className="flex gap-1">
                                        {[0, 1, 2, 3, 4].map((i) => (
                                            <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i < strength ? strengthColors[strength - 1] : 'bg-border'}`} />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1.5">Confirm New Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <input type={showConfirm ? 'text' : 'password'} required value={form.password_confirmation}
                                    onChange={(e) => setForm({ ...form, password_confirmation: e.target.value })}
                                    className="w-full pl-11 pr-12 py-2.5 rounded-xl border input-ring text-sm bg-background" placeholder="Confirm new password" />
                                <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                                    {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                            {form.password_confirmation && (
                                <div className={`flex items-center gap-1.5 mt-1 ${passwordsMatch ? 'text-emerald-600' : 'text-red-500'}`}>
                                    {passwordsMatch ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                                    <span className="text-xs">{passwordsMatch ? 'Passwords match' : 'Passwords do not match'}</span>
                                </div>
                            )}
                        </div>

                        <button type="submit" disabled={loading || (form.password_confirmation && !passwordsMatch)}
                            className="w-full btn-primary py-2.5 text-base">
                            <Shield className="h-4 w-4" />
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </svg>
                                    Resetting...
                                </span>
                            ) : 'Reset Password'}
                        </button>
                    </form>
                </>
            ) : (
                <div className="text-center animate-fade-in">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20">
                        <CheckCircle2 className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2 text-emerald-600">Password Reset!</h2>
                    <p className="text-muted-foreground mb-6">{message}</p>
                    <Link to="/login" className="btn-primary">
                        Go to Login
                    </Link>
                </div>
            )}

            {!success && (
                <p className="text-center text-sm text-muted-foreground mt-6">
                    <Link to="/login" className="inline-flex items-center gap-1 text-primary hover:text-primary/80 font-medium transition-colors">
                        <ArrowLeft className="h-4 w-4" /> Back to login
                    </Link>
                </p>
            )}
        </div>
    );
}
