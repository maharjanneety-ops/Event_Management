import { useState, useRef, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Shield, RefreshCw, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function VerifyOTP() {
    const { verifyOtp, resendOtp } = useAuth();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const email = searchParams.get('email') || '';
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const [countdown, setCountdown] = useState(60);
    const [canResend, setCanResend] = useState(false);
    const refs = useRef([]);

    useEffect(() => {
        if (!canResend && countdown > 0) {
            const timer = setInterval(() => setCountdown((c) => c - 1), 1000);
            return () => clearInterval(timer);
        }
        if (countdown === 0) setCanResend(true);
    }, [countdown, canResend]);

    const handleChange = (i, v) => {
        if (!/^\d*$/.test(v)) return;
        const next = [...otp];
        next[i] = v.slice(-1);
        setOtp(next);
        if (v && i < 5) refs.current[i + 1]?.focus();
    };

    const handleKey = (i, e) => {
        if (e.key === 'Backspace' && !otp[i] && i > 0) refs.current[i - 1]?.focus();
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
        const next = [...otp];
        pasted.split('').forEach((char, i) => { if (i < 6) next[i] = char; });
        setOtp(next);
        const focusIdx = Math.min(pasted.length, 5);
        refs.current[focusIdx]?.focus();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);
        try {
            await verifyOtp(email, otp.join(''));
            setSuccess('Verification successful! Redirecting...');
            setTimeout(() => navigate('/dashboard'), 800);
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid or expired OTP');
            setOtp(['', '', '', '', '', '']);
            refs.current[0]?.focus();
        } finally {
            setLoading(false);
        }
    };

    const handleResend = async () => {
        setCanResend(false);
        setCountdown(60);
        setError('');
        try {
            await resendOtp(email);
            setSuccess('New OTP sent!');
            setTimeout(() => setSuccess(''), 3000);
        } catch {
            setError('Failed to resend. Please try again.');
            setCanResend(true);
        }
    };

    if (!email) {
        return (
            <div className="text-center py-8 animate-fade-in">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-xl font-bold mb-2">Missing email</h2>
                <p className="text-muted-foreground mb-4">No email address provided. Please login again.</p>
                <button onClick={() => navigate('/login')}
                    className="btn-primary">
                    Go to Login
                </button>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            <div className="text-center mb-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20">
                    <Shield className="h-7 w-7 text-white" />
                </div>
                <h2 className="text-2xl font-bold">Verify OTP</h2>
                <p className="text-muted-foreground mt-1">
                    Enter the 6-digit code sent to <span className="font-medium text-foreground">{email}</span>
                </p>
            </div>

            {error && (
                <div className="flex items-center gap-2.5 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 px-4 py-3 rounded-xl mb-4 text-sm border border-red-100 dark:border-red-900/50 animate-fade-in">
                    <Shield className="h-4 w-4 flex-shrink-0" />
                    <span>{error}</span>
                </div>
            )}

            {success && (
                <div className="flex items-center gap-2.5 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 px-4 py-3 rounded-xl mb-4 text-sm border border-emerald-100 dark:border-emerald-900/50 animate-fade-in">
                    <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                    <span>{success}</span>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* OTP Inputs */}
                <div className="flex gap-3 justify-center">
                    {otp.map((d, i) => (
                        <input key={i}
                            ref={(el) => { refs.current[i] = el; }}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            value={d}
                            onChange={(e) => handleChange(i, e.target.value)}
                            onKeyDown={(e) => handleKey(i, e)}
                            onPaste={i === 0 ? handlePaste : undefined}
                            className={`w-12 h-14 text-center text-xl font-bold rounded-xl border-2 transition-all duration-200 bg-background
                                ${d ? 'border-primary ring-2 ring-primary/20' : 'border-border hover:border-muted-foreground/30'}
                                ${error ? 'border-red-500 ring-2 ring-red-500/20' : ''}
                                focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20`}
                            autoFocus={i === 0} />
                    ))}
                </div>

                <button type="submit" disabled={loading || otp.some((d) => !d) || !!success}
                    className="w-full btn-primary py-2.5 text-base">
                    {loading ? (
                        <span className="flex items-center gap-2">
                            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Verifying...
                        </span>
                    ) : 'Verify & Sign In'}
                </button>
            </form>

            {/* Resend */}
            <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                    Didn't receive the code?{' '}
                    {canResend ? (
                        <button onClick={handleResend}
                            className="inline-flex items-center gap-1 text-primary hover:text-primary/80 font-medium transition-colors">
                            <RefreshCw className="h-3.5 w-3.5" /> Resend OTP
                        </button>
                    ) : (
                        <span className="text-muted-foreground">
                            Resend in <span className="font-medium">{countdown}s</span>
                        </span>
                    )}
                </p>
            </div>

            <p className="text-center text-sm text-muted-foreground mt-4">
                <button onClick={() => navigate('/login')}
                    className="inline-flex items-center gap-1 text-primary hover:text-primary/80 font-medium transition-colors">
                    <ArrowLeft className="h-4 w-4" /> Back to login
                </button>
            </p>
        </div>
    );
}
