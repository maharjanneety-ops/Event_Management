import { Outlet, Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';

export default function AuthLayout() {
    return (
        <div className="min-h-screen flex relative overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-indigo-950/20 dark:via-purple-950/20 dark:to-pink-950/20">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-indigo-400/10 to-purple-400/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-pink-400/10 to-rose-400/10 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-indigo-300/5 to-purple-300/5 rounded-full blur-3xl" />

            <div className="flex-1 flex items-center justify-center px-4 py-12 relative">
                <div className="w-full max-w-md">
                    {/* Logo */}
                    <div className="text-center mb-8">
                        <Link to="/" className="inline-flex items-center gap-2.5 group">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/30 transition-shadow">
                                <Calendar className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-2xl font-bold gradient-text">EventHub</span>
                        </Link>
                    </div>

                    {/* Card */}
                    <div className="bg-white dark:bg-card/80 backdrop-blur-xl rounded-2xl shadow-xl shadow-indigo-500/5 border border-white/50 dark:border-white/10 p-8 animate-fade-in">
                        <Outlet />
                    </div>

                    {/* Footer */}
                    <p className="text-center text-xs text-muted-foreground mt-8">
                        &copy; {new Date().getFullYear()} EventHub. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
}
