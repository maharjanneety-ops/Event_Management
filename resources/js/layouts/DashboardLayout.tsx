import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import api from '@/services/api';
import {
    LayoutDashboard, Calendar, User, Settings, Users, Tickets, MessageCircle,
    Bell, LogOut, Menu, X, Moon, Sun, ChevronRight, Activity, TrendingUp, FileText,
    Smartphone, Grid3X3, Search, Plus, UsersRound, Heart, DollarSign, CalendarDays
} from 'lucide-react';

const iconMap: Record<string, any> = {
    '/dashboard': LayoutDashboard,
    '/events': Search,
    '/my-events': Calendar,
    '/my-events/create': Plus,
    '/my-registrations': Tickets,
    '/messages': MessageCircle,
    '/profile': User,
    '/settings': Settings,
    '/users': UsersRound,
    '/my-favorites': Heart,
    '/payments/history': DollarSign,
    '/calendar': CalendarDays,
    '/admin/users': Users,
    '/admin/events': Calendar,
    '/admin/categories': Grid3X3,
    '/admin/reports': TrendingUp,
    '/admin/activity-logs': Activity,
    '/admin/login-logs': FileText,
    '/admin/device-logs': Smartphone,
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { user, logout, isOrganizer, isSuperAdmin } = useAuth();
    const location = useLocation();
    const [notifications, setNotifications] = useState<any[]>([]);
    const [showNotifications, setShowNotifications] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
    const notifRef = useRef<HTMLDivElement>(null);
    const sidebarRef = useRef<HTMLDivElement>(null);

    // Dark mode toggle
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode]);

    // Notifications
    useEffect(() => {
        if (user) {
            const fetchNotifs = () => {
                api.get('/notifications').then((res) => {
                    setNotifications(res.data.data || []);
                }).catch(() => {});
            };
            fetchNotifs();
            const interval = setInterval(fetchNotifs, 30000);
            return () => clearInterval(interval);
        }
    }, [user]);

    // Click outside handlers
    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
                setShowNotifications(false);
            }
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    // Close sidebar on route change (mobile)
    useEffect(() => {
        setSidebarOpen(false);
    }, [location.pathname]);

    // Prevent body scroll when mobile sidebar is open
    useEffect(() => {
        if (sidebarOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [sidebarOpen]);

    const unreadCount = notifications.filter((n) => !n.read_at).length;

    const handleMarkAsRead = async (id: number) => {
        try {
            await api.post('/notifications/read', { id });
            setNotifications(notifications.map((n) =>
                n.id === id ? { ...n, read_at: new Date().toISOString() } : n
            ));
        } catch {}
    };

    const handleMarkAllAsRead = async () => {
        try {
            await api.post('/notifications/read-all');
            setNotifications(notifications.map((n) => ({ ...n, read_at: new Date().toISOString() })));
        } catch {}
    };

    const navItems: any[] = [
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { label: 'Discover', path: '/events', icon: Search },
    ];

    if (isOrganizer || isSuperAdmin) {
        navItems.push({ label: 'My Events', path: '/my-events', icon: Calendar });
    }

    if (user?.role === 'user') {
        navItems.push(
            { label: 'My Bookings', path: '/my-registrations', icon: Tickets },
            { label: 'My Favorites', path: '/my-favorites', icon: Heart },
        );
    }

    navItems.push(
        { label: 'Calendar', path: '/calendar', icon: CalendarDays },
        { label: 'Community', path: '/users', icon: UsersRound },
        { label: 'Messages', path: '/messages', icon: MessageCircle },
        { label: 'Payments', path: '/payments/history', icon: DollarSign },
        { label: 'Profile', path: '/profile', icon: User },
        { label: 'Settings', path: '/settings', icon: Settings },
    );

    if (isSuperAdmin) {
        navItems.push(
            { label: '', path: null, divider: true },
            { label: 'Users', path: '/admin/users', icon: Users },
            { label: 'Events', path: '/admin/events', icon: Calendar },
            { label: 'Categories', path: '/admin/categories', icon: Grid3X3 },
            { label: 'Reports', path: '/admin/reports', icon: TrendingUp },
            { label: 'Activity Logs', path: '/admin/activity-logs', icon: Activity },
            { label: 'Login Logs', path: '/admin/login-logs', icon: FileText },
            { label: 'Device Logs', path: '/admin/device-logs', icon: Smartphone },
        );
    }

    const isActive = (path: string | null) => {
        if (!path) return false;
        return location.pathname === path || location.pathname.startsWith(path + '/');
    };

    const SidebarContent = () => (
        <>
            {/* Logo */}
            <div className="p-5 border-b border-border/50">
                <Link to="/dashboard" className="flex items-center gap-2.5 group">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/30 transition-shadow">
                        <Calendar className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-lg font-bold gradient-text">EventHub</span>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
                {navItems.map((item) =>
                    item.divider ? (
                        <p key={item.label || 'divider'} className="px-3 pt-4 pb-1 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
                            Admin
                        </p>
                    ) : (
                        <Link key={item.path} to={item.path}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                                isActive(item.path)
                                    ? 'bg-gradient-to-r from-indigo-500/10 to-purple-500/10 text-primary shadow-sm border border-indigo-200/50 dark:border-indigo-800/50'
                                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                            }`}>
                            <item.icon className={`h-4 w-4 transition-colors ${
                                isActive(item.path) ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'
                            }`} />
                            <span>{item.label}</span>
                            {isActive(item.path) && (
                                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
                            )}
                        </Link>
                    )
                )}
            </nav>

            {/* User Section */}
            <div className="p-4 border-t border-border/50 space-y-3">
                <div className="flex items-center gap-3 px-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white shadow-md">
                        {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{user?.name}</p>
                        <p className="text-xs text-muted-foreground capitalize truncate">{user?.role?.replace('_', ' ')}</p>
                    </div>
                </div>

                {/* Dark Mode Toggle */}
                <button onClick={() => setDarkMode(!darkMode)}
                    className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-200">
                    {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                    <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
                </button>

                <button onClick={logout}
                    className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all duration-200">
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                </button>
            </div>
        </>
    );

    return (
        <div className="min-h-screen flex bg-background text-foreground">
            {/* Desktop Sidebar */}
            <aside className="w-64 bg-card border-r border-border/50 hidden md:flex flex-col shadow-sm">
                <SidebarContent />
            </aside>

            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-40 md:hidden">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
                    <div ref={sidebarRef} className="absolute left-0 top-0 h-full w-72 bg-card border-r border-border shadow-2xl animate-slide-in-right">
                        <div className="absolute top-3 right-3 z-50">
                            <button onClick={() => setSidebarOpen(false)}
                                className="p-2 rounded-xl hover:bg-accent transition-colors"
                                aria-label="Close menu">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <SidebarContent />
                    </div>
                </div>
            )}

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Top Header */}
                <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-lg border-b border-border/50 shadow-sm">
                    <div className="px-4 sm:px-6 py-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            {/* Mobile Menu Toggle */}
                            <button onClick={() => setSidebarOpen(true)}
                                className="md:hidden p-2 rounded-xl hover:bg-accent transition-colors"
                                aria-label="Open menu">
                                <Menu className="h-5 w-5" />
                            </button>

                            {/* Breadcrumb */}
                            <div className="hidden sm:flex items-center gap-1.5 text-sm text-muted-foreground">
                                <LayoutDashboard className="h-4 w-4" />
                                <ChevronRight className="h-3 w-3" />
                                <span className="text-foreground font-medium capitalize">
                                    {location.pathname === '/' ? 'Home' :
                                     location.pathname.split('/').filter(Boolean).pop()?.replace(/-/g, ' ') || 'Dashboard'}
                                </span>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            {/* Dark Mode Toggle (mobile) */}
                            <button onClick={() => setDarkMode(!darkMode)}
                                className="md:hidden p-2 rounded-xl hover:bg-accent transition-colors">
                                {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                            </button>

                            {/* Notifications */}
                            <div className="relative" ref={notifRef}>
                                <button onClick={() => setShowNotifications(!showNotifications)}
                                    className="relative p-2 rounded-xl hover:bg-accent transition-colors">
                                    <Bell className="h-5 w-5 text-muted-foreground" />
                                    {unreadCount > 0 && (
                                        <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-lg shadow-red-500/20 animate-pulse-glow">
                                            {unreadCount > 99 ? '99+' : unreadCount}
                                        </span>
                                    )}
                                </button>

                                {showNotifications && (
                                    <div className="absolute right-0 mt-2 w-80 bg-card rounded-2xl border border-border shadow-2xl z-50 animate-fade-in">
                                        <div className="p-4 border-b border-border/50 flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Bell className="h-4 w-4 text-muted-foreground" />
                                                <h3 className="text-sm font-semibold">Notifications</h3>
                                            </div>
                                            {unreadCount > 0 && (
                                                <button onClick={handleMarkAllAsRead}
                                                    className="text-xs font-medium text-primary hover:text-primary/80 transition-colors">
                                                    Mark all read
                                                </button>
                                            )}
                                        </div>
                                        <div className="max-h-80 overflow-y-auto">
                                            {notifications.length === 0 ? (
                                                <div className="p-8 text-center">
                                                    <Bell className="h-8 w-8 mx-auto mb-3 text-muted-foreground" />
                                                    <p className="text-sm text-muted-foreground">No notifications yet</p>
                                                </div>
                                            ) : (
                                                notifications.slice(0, 20).map((notif) => (
                                                    <button key={notif.id} onClick={() => handleMarkAsRead(notif.id)}
                                                        className={`w-full text-left p-4 border-b border-border/30 last:border-0 hover:bg-accent/50 transition-all duration-150 ${
                                                            !notif.read_at ? 'bg-primary/[0.03] border-l-2 border-l-primary' : ''
                                                        }`}>
                                                        <div className="flex items-start gap-3">
                                                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${
                                                                !notif.read_at ? 'bg-primary/10' : 'bg-muted'
                                                            }`}>
                                                                <Bell className={`h-4 w-4 ${!notif.read_at ? 'text-primary' : 'text-muted-foreground'}`} />
                                                            </div>
                                                            <div className="flex-1 min-w-0">
                                                                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">{notif.type}</p>
                                                                <p className={`text-sm ${!notif.read_at ? 'font-semibold' : 'font-medium'}`}>{notif.title}</p>
                                                                {notif.message && <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{notif.message}</p>}
                                                                <p className="text-[10px] text-muted-foreground mt-1.5">
                                                                    {new Date(notif.created_at).toLocaleString()}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </button>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fade-in">
                    {children}
                </main>
            </div>
        </div>
    );
}
