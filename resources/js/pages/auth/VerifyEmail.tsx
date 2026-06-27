import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { CheckCircle2, XCircle, Mail, RefreshCw, Loader2 } from 'lucide-react';

export default function VerifyEmail() {
    const { verifyEmail, resendVerification } = useAuth();
    const [searchParams] = useSearchParams();
    const [status, setStatus] = useState('pending');
    const [message, setMessage] = useState('');
    const [resending, setResending] = useState(false);

    const email = searchParams.get('email');
    const token = searchParams.get('token');

    useEffect(() => {
        if (token) {
            setStatus('loading');
            verifyEmail(token)
                .then(() => { setStatus('success'); setMessage('Your email has been verified!'); })
                .catch(() => { setStatus('error'); setMessage('This link is invalid or has expired.'); });
        }
    }, [token]);

    const handleResend = async () => {
        if (!email) return;
        setResending(true);
        try { await resendVerification(email); setMessage('Verification email resent! Check your inbox.'); }
        catch { setMessage('Failed to resend. Please try again.'); }
        finally { setResending(false); }
    };

    return (
        <div className="animate-fade-in text-center">
            {status === 'pending' && !token && (
                <>
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/20 animate-float">
                        <Mail className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Verify your email</h2>
                    <p className="text-muted-foreground mb-2">
                        {email ? (
                            <>We've sent a verification link to <span className="font-medium text-foreground">{email}</span></>
                        ) : (
                            'We\'ve sent a verification link to your email.'
                        )}
                    </p>
                    <p className="text-xs text-muted-foreground mb-6">Check your inbox and click the link to verify your account.</p>
                    {email && (
                        <button onClick={handleResend} disabled={resending}
                            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors">
                            <RefreshCw className={`h-4 w-4 ${resending ? 'animate-spin' : ''}`} />
                            {resending ? 'Sending...' : 'Resend verification email'}
                        </button>
                    )}
                    <p className="mt-8">
                        <Link to="/login" className="btn-primary">
                            Go to Login
                        </Link>
                    </p>
                </>
            )}

            {status === 'loading' && (
                <div className="py-8">
                    <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
                    <p className="text-muted-foreground">Verifying your email...</p>
                </div>
            )}

            {status === 'success' && (
                <>
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20">
                        <CheckCircle2 className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2 text-emerald-600">Email Verified!</h2>
                    <p className="text-muted-foreground mb-6">{message}</p>
                    <Link to="/login?verified=1" className="btn-primary">
                        Continue to Login
                    </Link>
                </>
            )}

            {status === 'error' && (
                <>
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-red-500/20">
                        <XCircle className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2 text-red-600">Verification Failed</h2>
                    <p className="text-muted-foreground mb-2">{message}</p>
                    <p className="text-xs text-muted-foreground mb-6">
                        {email ? 'Try requesting a new verification link.' : 'Please try registering again.'}
                    </p>
                    {email && (
                        <button onClick={handleResend} disabled={resending}
                            className="btn-primary">
                            <RefreshCw className={`h-4 w-4 ${resending ? 'animate-spin' : ''}`} />
                            {resending ? 'Sending...' : 'Resend Verification'}
                        </button>
                    )}
                    {!email && (
                        <Link to="/register" className="btn-primary">
                            Register Again
                        </Link>
                    )}
                </>
            )}
        </div>
    );
}
