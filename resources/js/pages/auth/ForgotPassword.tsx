import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '@/services/api';
import { Mail, ArrowLeft, Send, CheckCircle2, XCircle } from 'lucide-react';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');
        try {
            await api.post('/auth/forgot-password', { email });
            setSent(true);
            setMessage('If the account exists, a password reset link has been sent.');
        } catch {
            setError('Failed to send reset link. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade-in">
            {!sent ? (
                <>
                    <div className="text-center mb-8">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-orange-500/20">
                            <Mail className="h-7 w-7 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold">Forgot password?</h2>
                        <p className="text-muted-foreground mt-1">Enter your email and we'll send you a reset link.</p>
                    </div>

                    {error && (
                        <div className="flex items-center gap-2.5 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 px-4 py-3 rounded-xl mb-4 text-sm border border-red-100 dark:border-red-900/50 animate-fade-in">
                            <XCircle className="h-4 w-4 flex-shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium mb-1.5">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-11 pr-4 py-2.5 rounded-xl border input-ring text-sm bg-background" placeholder="you@example.com" required />
                            </div>
                        </div>

                        <button type="submit" disabled={loading}
                            className="w-full btn-primary py-2.5 text-base">
                            <Send className="h-4 w-4" />
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </svg>
                                    Sending...
                                </span>
                            ) : 'Send Reset Link'}
                        </button>
                    </form>
                </>
            ) : (
                <div className="text-center animate-fade-in">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20">
                        <CheckCircle2 className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Check your email</h2>
                    <p className="text-muted-foreground mb-2">{message}</p>
                    <p className="text-xs text-muted-foreground mb-6">Didn't receive the email? Check your spam folder or try again.</p>
                    <button onClick={() => setSent(false)}
                        className="text-sm text-primary hover:text-primary/80 font-medium transition-colors">
                        Try another email
                    </button>
                </div>
            )}

            <p className="text-center text-sm text-muted-foreground mt-6">
                <Link to="/login" className="inline-flex items-center gap-1 text-primary hover:text-primary/80 font-semibold transition-colors">
                    <ArrowLeft className="h-4 w-4" /> Back to login
                </Link>
            </p>
        </div>
    );
}
