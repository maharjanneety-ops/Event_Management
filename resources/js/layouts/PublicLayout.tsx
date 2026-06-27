import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Menu, X, Calendar, ChevronDown } from 'lucide-react';

export default function PublicLayout() {
    const { user } = useAuth();
    const location = useLocation();
    const [mobileMenu, setMobileMenu] = useState(false);

    const isActive = (path) => location.pathname === path;

    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground">
            {/* Sticky Header with Glass Effect */}
            <header className="sticky top-0 z-50 glass border-b border-white/20 dark:border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2.5 group">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/30 transition-shadow">
                                <Calendar className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-xl font-bold gradient-text">EventHub</span>
                        </Link>

                        {/* Desktop Nav */}
                        <nav className="hidden md:flex items-center gap-1">
                            <Link to="/"
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                    isActive('/') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                                }`}>
                                Home
                            </Link>
                            <Link to="/events"
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                    isActive('/events') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                                }`}>
                                Events
                            </Link>
                        </nav>

                        {/* Desktop Auth */}
                        <div className="hidden md:flex items-center gap-3">
                            {user ? (
                                <Link to="/dashboard"
                                    className="btn-primary">
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link to="/login"
                                        className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-accent">
                                        Sign In
                                    </Link>
                                    <Link to="/register"
                                        className="btn-primary">
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setMobileMenu(!mobileMenu)}
                            className="md:hidden p-2 rounded-lg hover:bg-accent transition-colors"
                            aria-label="Toggle menu">
                            {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenu && (
                    <div className="md:hidden border-t border-border/50 animate-fade-in">
                        <div className="px-4 py-4 space-y-2">
                            <Link to="/"
                                onClick={() => setMobileMenu(false)}
                                className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                                    isActive('/') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent'
                                }`}>
                                Home
                            </Link>
                            <Link to="/events"
                                onClick={() => setMobileMenu(false)}
                                className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                                    isActive('/events') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent'
                                }`}>
                                Events
                            </Link>
                            <hr className="my-2 border-border" />
                            {user ? (
                                <Link to="/dashboard"
                                    onClick={() => setMobileMenu(false)}
                                    className="block w-full text-center btn-primary">
                                    Dashboard
                                </Link>
                            ) : (
                                <div className="space-y-2 pt-2">
                                    <Link to="/login"
                                        onClick={() => setMobileMenu(false)}
                                        className="block w-full text-center px-4 py-2.5 rounded-lg text-sm font-medium border border-border hover:bg-accent transition-colors">
                                        Sign In
                                    </Link>
                                    <Link to="/register"
                                        onClick={() => setMobileMenu(false)}
                                        className="block w-full text-center btn-primary">
                                        Get Started
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main className="flex-1">
                <Outlet />
            </main>

            {/* Enhanced Footer */}
            <footer className="border-t bg-gradient-to-b from-background to-muted/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid md:grid-cols-4 gap-8">
                        <div className="md:col-span-2">
                            <div className="flex items-center gap-2.5 mb-4">
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                                    <Calendar className="h-4 w-4 text-white" />
                                </div>
                                <span className="text-lg font-bold gradient-text">EventHub</span>
                            </div>
                            <p className="text-sm text-muted-foreground max-w-md">
                                Discover, register, and connect at amazing events. From conferences to workshops,
                                find the experiences that matter to you.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold mb-4">Platform</h4>
                            <div className="space-y-3">
                                <Link to="/events" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Browse Events</Link>
                                <Link to="/register" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Create Account</Link>
                                <Link to="/login" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Sign In</Link>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold mb-4">Support</h4>
                            <div className="space-y-3">
                                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Help Center</a>
                                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Contact Us</a>
                                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</a>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-muted-foreground">
                            &copy; {new Date().getFullYear()} EventHub. All rights reserved.
                        </p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
                            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
                            <a href="#" className="hover:text-foreground transition-colors">Cookies</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
