import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import api from '@/services/api';
import {
    Activity, Calendar, Users, TicketCheck, TrendingUp, ArrowRight, MessageCircle,
    Plus, Search, Star, MapPin, Clock, DollarSign, Sparkles, BarChart3,
    BellRing, ChevronRight, Zap, Gift, Target, Eye
} from 'lucide-react';

function AnimatedCounter({ value, suffix = '', duration = 1500 }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const counted = useRef(false);

    useEffect(() => {
        if (counted.current) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    counted.current = true;
                    const steps = 30;
                    const increment = value / steps;
                    const interval = duration / steps;
                    let step = 0;
                    const timer = setInterval(() => {
                        step++;
                        setCount(Math.min(Math.round(increment * step), value));
                        if (step >= steps) clearInterval(timer);
                    }, interval);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [value, duration]);

    return <span ref={ref}>{count}{suffix}</span>;
}

function StatCard({ label, value, icon: Icon, color, bg, trend }) {
    return (
        <div className="group p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 card-hover">
            <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
                    <Icon className={`h-5 w-5 ${color}`} />
                </div>
                {trend !== undefined && (
                    <span className={`flex items-center gap-1 text-xs font-medium ${trend >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                        <TrendingUp className={`h-3 w-3 ${trend < 0 ? 'rotate-180' : ''}`} />
                        {trend > 0 ? '+' : ''}{trend}%
                    </span>
                )}
            </div>
            <p className="text-2xl font-bold mb-1">
                <AnimatedCounter value={value} />
            </p>
            <p className="text-xs text-muted-foreground">{label}</p>
        </div>
    );
}

function EventCard({ event }) {
    const capacityPercent = event.max_attendees > 0
        ? Math.min((event.registered_count / event.max_attendees) * 100, 100)
        : Math.min(event.registered_count * 8, 100);
    const isFull = event.max_attendees > 0 && event.registered_count >= event.max_attendees;
    const daysUntil = event.start_datetime
        ? Math.ceil((new Date(event.start_datetime) - new Date()) / (1000 * 60 * 60 * 24))
        : null;

    return (
        <Link to={`/events/${event.id}`}
            className="group relative overflow-hidden rounded-2xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 card-hover">
            <div className="flex items-start gap-4 p-5">
                <div className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 flex items-center justify-center flex-shrink-0 overflow-hidden ring-1 ring-black/5">
                    {event.cover_image ? (
                        <img src={event.cover_image} alt="" className="w-full h-full object-cover" />
                    ) : (
                        <Calendar className="h-7 w-7 text-primary/50 group-hover:scale-110 transition-transform duration-300" />
                    )}
                    {isFull && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <span className="text-[10px] font-bold text-white uppercase tracking-wider">Full</span>
                        </div>
                    )}
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                            <div className="flex items-center gap-2">
                                <h3 className="font-semibold truncate group-hover:text-primary transition-colors">{event.title}</h3>
                                {event.is_featured && (
                                    <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                                )}
                            </div>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-xs text-muted-foreground">
                                {event.category && (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-muted font-medium">
                                        {event.category.name}
                                    </span>
                                )}
                                {event.venue_city && (
                                    <span className="inline-flex items-center gap-1">
                                        <MapPin className="h-3 w-3" /> {event.venue_city}
                                    </span>
                                )}
                                {event.start_datetime && (
                                    <span className="inline-flex items-center gap-1">
                                        <Clock className="h-3 w-3" /> {new Date(event.start_datetime).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    </span>
                                )}
                                {event.price !== undefined && (
                                    <span className="inline-flex items-center gap-1">
                                        <DollarSign className="h-3 w-3" /> {event.price > 0 ? `$${event.price}` : 'Free'}
                                    </span>
                                )}
                            </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    {/* Capacity bar */}
                    <div className="mt-3 flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full transition-all duration-500 ${
                                    isFull ? 'bg-red-500' : capacityPercent > 80 ? 'bg-orange-500' : 'bg-primary/60'
                                }`}
                                style={{ width: `${capacityPercent}%` }}
                            />
                        </div>
                        <span className="text-[10px] text-muted-foreground whitespace-nowrap font-medium">
                            {event.registered_count}{event.max_attendees > 0 ? ` / ${event.max_attendees}` : ''}
                        </span>
                    </div>

                    {/* Days until badge */}
                    {daysUntil !== null && daysUntil >= 0 && (
                        <div className="mt-2 flex items-center gap-1">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium ${
                                daysUntil <= 3
                                    ? 'bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400'
                                    : daysUntil <= 7
                                    ? 'bg-orange-50 text-orange-600 dark:bg-orange-950/30 dark:text-orange-400'
                                    : 'bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400'
                            }`}>
                                <Clock className="h-2.5 w-2.5" />
                                {daysUntil === 0 ? 'Today!' : daysUntil === 1 ? 'Tomorrow' : `${daysUntil} days`}
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </Link>
    );
}

function SkeletonEventCard() {
    return (
        <div className="p-5 rounded-2xl border border-border/50">
            <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-xl skeleton" />
                <div className="flex-1 space-y-3">
                    <div className="h-5 w-48 skeleton" />
                    <div className="h-4 w-32 skeleton" />
                    <div className="h-3 w-full skeleton" />
                    <div className="h-3 w-24 skeleton" />
                </div>
            </div>
        </div>
    );
}

export default function Dashboard() {
    const { user, isOrganizer, isSuperAdmin, isUser } = useAuth();
    const [stats, setStats] = useState(null);
    const [recentEvents, setRecentEvents] = useState([]);
    const [registrations, setRegistrations] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [greeting, setGreeting] = useState('');

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting('Good morning');
        else if (hour < 17) setGreeting('Good afternoon');
        else setGreeting('Good evening');
    }, []);

    useEffect(() => {
        const promises = [];

        if (isSuperAdmin) {
            promises.push(
                api.get('/admin/reports/summary').then(r => setStats(r.data.data)).catch(() => {}),
                api.get('/events/all?limit=5').then(r => setRecentEvents(r.data.data || [])).catch(() => {}),
            );
        } else if (isOrganizer) {
            promises.push(
                api.get('/events').then(r => setRecentEvents(r.data.data || [])).catch(() => {}),
            );
        } else if (isUser) {
            promises.push(
                api.get('/events/all?limit=5').then(r => setRecentEvents(r.data.data || [])).catch(() => {}),
                api.get('/my-registrations').then(r => setRegistrations(r.data.data || [])).catch(() => {}),
            );
        }

        // Fetch notifications for everyone
        promises.push(
            api.get('/notifications').then(r => setNotifications(r.data.data || [])).catch(() => {})
        );

        Promise.all(promises).finally(() => setLoading(false));
    }, [user]);

    const unreadCount = notifications.filter(n => !n.read_at).length;
    const confirmedRegistrations = registrations.filter(r => r.status === 'confirmed');
    const upcomingEvents = recentEvents.slice(0, 5);

    // Organizer stats computed from events
    const organizerTotalRegistrations = recentEvents.reduce((sum, e) => sum + (e.registered_count || 0), 0);
    const organizerPublishedEvents = recentEvents.filter(e => e.status === 'published').length;

    const quickActions = [
        ...(isOrganizer || isSuperAdmin ? [{
            label: 'Create Event',
            path: '/my-events/create',
            icon: Plus,
            gradient: 'from-indigo-500 to-purple-600',
            desc: 'Host a new event',
            stat: isOrganizer ? `${recentEvents.length} events` : null
        }] : []),
        {
            label: 'Browse Events',
            path: '/events',
            icon: Search,
            gradient: 'from-emerald-500 to-teal-600',
            desc: 'Discover new events',
            stat: null
        },
        ...(isUser ? [{
            label: 'My Registrations',
            path: '/my-registrations',
            icon: TicketCheck,
            gradient: 'from-orange-500 to-red-600',
            desc: 'View your registrations',
            stat: `${confirmedRegistrations.length} registered`
        }] : []),
        {
            label: 'Messages',
            path: '/messages',
            icon: MessageCircle,
            gradient: 'from-blue-500 to-cyan-600',
            desc: 'Check your messages',
            stat: null
        },
        ...(isSuperAdmin ? [{
            label: 'Reports',
            path: '/admin/reports',
            icon: BarChart3,
            gradient: 'from-pink-500 to-rose-600',
            desc: 'View platform analytics',
            stat: null
        }] : []),
    ];

    return (
        <div className="animate-fade-in space-y-8">
            {/* ===== WELCOME BANNER ===== */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 animate-float" />
                <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2 animate-float" style={{ animationDelay: '1s' }} />
                <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-white/[0.03] rounded-full animate-float" style={{ animationDelay: '2s' }} />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.1)_0%,_transparent_60%)]" />

                <div className="relative p-6 md:p-8 lg:p-10">
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                        <div className="space-y-3">
                            {/* Greeting badge */}
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs font-medium text-white/80">
                                <Sparkles className="h-3 w-3" />
                                {greeting}
                            </div>

                            <div>
                                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">
                                    {user?.name?.split(' ')[0] || 'there'}! 👋
                                </h1>
                                <p className="text-indigo-100/80 mt-1.5 max-w-xl text-sm md:text-base">
                                    {isSuperAdmin ? 'Your platform is thriving. Here\'s what\'s happening today.' :
                                     isOrganizer ? 'Manage your events, track registrations, and connect with attendees.' :
                                     'Discover events, manage registrations, and stay connected.'}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            {/* Role badge */}
                            <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/10 text-white text-sm backdrop-blur-sm">
                                <Activity className="h-4 w-4" />
                                <span className="capitalize font-medium">{user?.role?.replace('_', ' ')}</span>
                            </div>
                            {/* Notifications badge */}
                            <Link to="/settings"
                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/10 text-white/80 text-sm hover:bg-white/20 hover:text-white transition-all backdrop-blur-sm">
                                <BellRing className="h-4 w-4" />
                                {unreadCount > 0 && (
                                    <span className="text-xs font-bold bg-red-500 text-white px-1.5 py-0.5 rounded-full">
                                        {unreadCount > 9 ? '9+' : unreadCount}
                                    </span>
                                )}
                            </Link>
                        </div>
                    </div>

                    {/* Mini stat row for all roles */}
                    <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {isSuperAdmin && stats ? (
                            <>
                                <div className="px-4 py-3 rounded-xl bg-white/10 border border-white/5">
                                    <p className="text-2xl font-bold text-white"><AnimatedCounter value={stats.total_users} /></p>
                                    <p className="text-[11px] text-indigo-200">Total Users</p>
                                </div>
                                <div className="px-4 py-3 rounded-xl bg-white/10 border border-white/5">
                                    <p className="text-2xl font-bold text-white"><AnimatedCounter value={stats.total_events} /></p>
                                    <p className="text-[11px] text-indigo-200">Total Events</p>
                                </div>
                                <div className="px-4 py-3 rounded-xl bg-white/10 border border-white/5">
                                    <p className="text-2xl font-bold text-white"><AnimatedCounter value={stats.total_registrations} /></p>
                                    <p className="text-[11px] text-indigo-200">Registrations</p>
                                </div>
                                <div className="px-4 py-3 rounded-xl bg-white/10 border border-white/5">
                                    <p className="text-2xl font-bold text-white"><AnimatedCounter value={stats.active_events} /></p>
                                    <p className="text-[11px] text-indigo-200">Active Events</p>
                                </div>
                            </>
                        ) : isOrganizer ? (
                            <>
                                <div className="px-4 py-3 rounded-xl bg-white/10 border border-white/5">
                                    <p className="text-2xl font-bold text-white"><AnimatedCounter value={recentEvents.length} /></p>
                                    <p className="text-[11px] text-indigo-200">Total Events</p>
                                </div>
                                <div className="px-4 py-3 rounded-xl bg-white/10 border border-white/5">
                                    <p className="text-2xl font-bold text-white"><AnimatedCounter value={organizerPublishedEvents} /></p>
                                    <p className="text-[11px] text-indigo-200">Published</p>
                                </div>
                                <div className="px-4 py-3 rounded-xl bg-white/10 border border-white/5">
                                    <p className="text-2xl font-bold text-white"><AnimatedCounter value={organizerTotalRegistrations} /></p>
                                    <p className="text-[11px] text-indigo-200">Total Registrations</p>
                                </div>
                                <div className="px-4 py-3 rounded-xl bg-white/10 border border-white/5">
                                    <p className="text-2xl font-bold text-white"><AnimatedCounter value={recentEvents.filter(e => e.status === 'draft').length} /></p>
                                    <p className="text-[11px] text-indigo-200">In Draft</p>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="px-4 py-3 rounded-xl bg-white/10 border border-white/5">
                                    <p className="text-2xl font-bold text-white"><AnimatedCounter value={recentEvents.length} /></p>
                                    <p className="text-[11px] text-indigo-200">Available Events</p>
                                </div>
                                <div className="px-4 py-3 rounded-xl bg-white/10 border border-white/5">
                                    <p className="text-2xl font-bold text-white"><AnimatedCounter value={confirmedRegistrations.length} /></p>
                                    <p className="text-[11px] text-indigo-200">My Registrations</p>
                                </div>
                                <div className="px-4 py-3 rounded-xl bg-white/10 border border-white/5">
                                    <p className="text-2xl font-bold text-white">
                                        <AnimatedCounter value={recentEvents.filter(e => e.is_featured).length} />
                                    </p>
                                    <p className="text-[11px] text-indigo-200">Featured Events</p>
                                </div>
                                <div className="px-4 py-3 rounded-xl bg-white/10 border border-white/5">
                                    <p className="text-2xl font-bold text-white">
                                        <AnimatedCounter value={recentEvents.filter(e => e.price === 0 || e.price === '0').length} />
                                    </p>
                                    <p className="text-[11px] text-indigo-200">Free Events</p>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* ===== QUICK ACTIONS ===== */}
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <Zap className="h-4 w-4 text-primary" />
                    <h2 className="text-lg font-semibold">Quick Actions</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {quickActions.map((action) => (
                        <Link key={action.path} to={action.path}
                            className="group relative p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 card-hover overflow-hidden">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/[0.02] to-transparent rounded-bl-full" />
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center mb-3 shadow-lg shadow-${action.gradient.split(' ')[0].replace('from-', '')}/20 group-hover:scale-110 transition-transform duration-300`}>
                                <action.icon className="h-5 w-5 text-white" />
                            </div>
                            <h3 className="font-semibold text-sm group-hover:text-primary transition-colors">{action.label}</h3>
                            <p className="text-xs text-muted-foreground mt-1">{action.desc}</p>
                            {action.stat && (
                                <div className="mt-2 pt-2 border-t border-border/30">
                                    <span className="text-[11px] font-medium text-primary">{action.stat}</span>
                                </div>
                            )}
                        </Link>
                    ))}
                </div>
            </div>

            {/* ===== ADMIN STATS ===== */}
            {isSuperAdmin && stats && (
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <BarChart3 className="h-4 w-4 text-purple-500" />
                        <h2 className="text-lg font-semibold">Platform Overview</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        <StatCard label="Total Users" value={stats.total_users} icon={Users} color="text-blue-600" bg="bg-blue-50 dark:bg-blue-950/30" trend={12} />
                        <StatCard label="Total Events" value={stats.total_events} icon={Calendar} color="text-purple-600" bg="bg-purple-50 dark:bg-purple-950/30" trend={8} />
                        <StatCard label="Registrations" value={stats.total_registrations} icon={TicketCheck} color="text-emerald-600" bg="bg-emerald-50 dark:bg-emerald-950/30" trend={24} />
                        <StatCard label="Active Events" value={stats.active_events} icon={Target} color="text-orange-600" bg="bg-orange-50 dark:bg-orange-950/30" trend={5} />
                        <StatCard label="Organizers" value={stats.organizers_count} icon={TrendingUp} color="text-indigo-600" bg="bg-indigo-50 dark:bg-indigo-950/30" trend={15} />
                    </div>
                </div>
            )}

            {/* ===== ORGANIZER STATS ===== */}
            {isOrganizer && recentEvents.length > 0 && (
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <Target className="h-4 w-4 text-emerald-500" />
                        <h2 className="text-lg font-semibold">Your Stats</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <StatCard label="Total Events" value={recentEvents.length} icon={Calendar} color="text-purple-600" bg="bg-purple-50 dark:bg-purple-950/30" />
                        <StatCard label="Published" value={organizerPublishedEvents} icon={Eye} color="text-emerald-600" bg="bg-emerald-50 dark:bg-emerald-950/30" />
                        <StatCard label="Registrations" value={organizerTotalRegistrations} icon={Users} color="text-blue-600" bg="bg-blue-50 dark:bg-blue-950/30" />
                        <StatCard label="Free Events" value={recentEvents.filter(e => e.price === 0 || e.price === '0').length} icon={Gift} color="text-orange-600" bg="bg-orange-50 dark:bg-orange-950/30" />
                    </div>
                </div>
            )}

            {/* ===== USER REGISTRATIONS ===== */}
            {isUser && confirmedRegistrations.length > 0 && (
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <TicketCheck className="h-4 w-4 text-primary" />
                            <h2 className="text-lg font-semibold">Your Upcoming Events</h2>
                        </div>
                        <Link to="/my-registrations"
                            className="text-sm text-primary hover:text-primary/80 font-medium inline-flex items-center gap-1 transition-colors">
                            View all <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                    </div>
                    <div className="grid gap-3">
                        {confirmedRegistrations.slice(0, 3).map((reg) => {
                            const event = reg.event || {};
                            return (
                                <Link key={reg.id} to={`/events/${event.id}`}
                                    className="group p-4 rounded-2xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-md transition-all duration-300 card-hover">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 flex items-center justify-center ring-1 ring-black/5">
                                            <TicketCheck className="h-6 w-6 text-emerald-500" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-semibold text-sm group-hover:text-primary transition-colors truncate">{event.title}</p>
                                            <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                                                {event.venue_city && <span>{event.venue_city}</span>}
                                                {event.start_datetime && (
                                                    <>
                                                        <span>•</span>
                                                        <span>{new Date(event.start_datetime).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                        <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* ===== UPCOMING / YOUR EVENTS ===== */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-primary" />
                        <h2 className="text-lg font-semibold">
                            {isOrganizer ? 'Your Events' : 'Upcoming Events'}
                        </h2>
                    </div>
                    <Link to={isOrganizer ? '/my-events' : '/events'}
                        className="text-sm text-primary hover:text-primary/80 font-medium inline-flex items-center gap-1 transition-colors">
                        View all <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                </div>

                {loading ? (
                    <div className="grid gap-4">
                        {[1, 2, 3].map((i) => <SkeletonEventCard key={i} />)}
                    </div>
                ) : upcomingEvents.length === 0 ? (
                    <div className="text-center py-12 rounded-2xl border border-dashed border-border bg-card/50">
                        <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                        <h3 className="font-semibold mb-2">
                            {isOrganizer ? 'No events yet' : 'No events found'}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">
                            {isOrganizer ? 'Create your first event to get started.' : 'Check back later for new events.'}
                        </p>
                        {isOrganizer && (
                            <Link to="/my-events/create" className="btn-primary text-sm">
                                <Plus className="h-4 w-4" /> Create Event
                            </Link>
                        )}
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {upcomingEvents.map((event) => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                )}
            </div>

            {/* ===== QUICK STATS FOOTER ===== */}
            {!loading && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-500/5 to-purple-500/5 border border-indigo-500/10">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                                <Sparkles className="h-4 w-4 text-indigo-600" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold">{recentEvents.filter(e => e.is_featured).length}</p>
                                <p className="text-[10px] text-muted-foreground">Featured Events</p>
                            </div>
                        </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/5 to-teal-500/5 border border-emerald-500/10">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                <DollarSign className="h-4 w-4 text-emerald-600" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold">{recentEvents.filter(e => e.price === 0 || e.price === '0').length}</p>
                                <p className="text-[10px] text-muted-foreground">Free Events</p>
                            </div>
                        </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-500/5 to-red-500/5 border border-orange-500/10">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center">
                                <MapPin className="h-4 w-4 text-orange-600" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold">{new Set(recentEvents.map(e => e.venue_city).filter(Boolean)).size}</p>
                                <p className="text-[10px] text-muted-foreground">Cities</p>
                            </div>
                        </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500/5 to-cyan-500/5 border border-blue-500/10">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                                <Users className="h-4 w-4 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold">{recentEvents.reduce((sum, e) => sum + (e.registered_count || 0), 0)}</p>
                                <p className="text-[10px] text-muted-foreground">Total Attendees</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
