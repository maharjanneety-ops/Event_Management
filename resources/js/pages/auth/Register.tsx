import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { UserPlus, Mail, Lock, User, Eye, EyeOff, CheckCircle2, XCircle } from 'lucide-react';

export default function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', email: '', password: '', password_confirmation: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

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
    const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
    const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-emerald-500', 'bg-green-500'];
    const passwordsMatch = form.password && form.password_confirmation && form.password === form.password_confirmation;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await register(form);
            navigate(`/verify-email?email=${encodeURIComponent(form.email)}`);
        } catch (err) {
            const errors = err.response?.data?.errors;
            if (errors) {
                const firstError = Object.values(errors)[0]?.[0];
                setError(firstError || 'Registration failed.');
            } else {
                setError(err.response?.data?.message || 'Registration failed. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade-in">
            {/* Header */}
            <div className="text-center mb-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/20">
                    <UserPlus className="h-7 w-7 text-white" />
                </div>
                <h2 className="text-2xl font-bold">Create an account</h2>
                <p className="text-muted-foreground mt-1">Join EventHub to discover amazing events</p>
            </div>

            {/* Error */}
            {error && (
                <div className="flex items-center gap-2.5 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 px-4 py-3 rounded-xl mb-4 text-sm border border-red-100 dark:border-red-900/50 animate-fade-in">
                    <XCircle className="h-4 w-4 flex-shrink-0" />
                    <span>{error}</span>
                </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1.5">Full Name</label>
                    <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full pl-11 pr-4 py-2.5 rounded-xl border input-ring text-sm bg-background" placeholder="Your full name" />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1.5">Email</label>
                    <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className="w-full pl-11 pr-4 py-2.5 rounded-xl border input-ring text-sm bg-background" placeholder="you@example.com" />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1.5">Password</label>
                    <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input type={showPassword ? 'text' : 'password'} required value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                            className="w-full pl-11 pr-12 py-2.5 rounded-xl border input-ring text-sm bg-background" placeholder="Min. 8 characters" />
                        <button type="button" onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                    </div>
                    {/* Password Strength */}
                    {form.password && (
                        <div className="mt-2 space-y-1">
                            <div className="flex gap-1">
                                {[0, 1, 2, 3, 4].map((i) => (
                                    <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i < strength ? strengthColors[strength - 1] : 'bg-border'}`} />
                                ))}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Strength: <span className="font-medium" style={{ color: strength > 0 ? strengthColors[strength - 1].replace('bg-', '') : undefined }}>
                                    {strengthLabels[strength - 1] || 'Too short'}
                                </span>
                            </p>
                        </div>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1.5">Confirm Password</label>
                    <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input type={showConfirm ? 'text' : 'password'} required value={form.password_confirmation}
                            onChange={(e) => setForm({ ...form, password_confirmation: e.target.value })}
                            className="w-full pl-11 pr-12 py-2.5 rounded-xl border input-ring text-sm bg-background" placeholder="Confirm your password" />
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
                    <UserPlus className="h-4 w-4" />
                    {loading ? (
                        <span className="flex items-center gap-2">
                            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Creating account...
                        </span>
                    ) : 'Create Account'}
                </button>
            </form>

            {/* Terms */}
            <p className="text-xs text-muted-foreground text-center mt-4">
                By creating an account, you agree to our{' '}
                <a href="#" className="text-primary hover:underline">Terms of Service</a> and{' '}
                <a href="#" className="text-primary hover:underline">Privacy Policy</a>.
            </p>

            {/* Footer */}
            <p className="text-center text-sm text-muted-foreground mt-6">
                Already have an account?{' '}
                <Link to="/login" className="text-primary hover:text-primary/80 font-semibold transition-colors">
                    Sign in
                </Link>
            </p>
        </div>
    );
}
