import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '@/services/api';
import { Calendar, MapPin, XCircle, CheckCircle, Ticket, Clock, User } from 'lucide-react';

export default function MyRegistrations() {
    const [registrations, setRegistrations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/my-registrations').then((res) => {
            setRegistrations(res.data.data || []);
        }).catch(() => {}).finally(() => setLoading(false));
    }, []);

    const handleCancel = async (eventId: number) => {
        if (!confirm('Cancel your booking for this event?')) return;
        try {
            await api.post('/events/cancel', { event_id: eventId });
            setRegistrations(registrations.map((r) =>
                r.event_id === eventId ? { ...r, status: 'cancelled', cancelled_at: new Date().toISOString() } : r
            ));
        } catch (err) {
            alert('Failed to cancel booking.');
        }
    };

    if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;

    const confirmed = registrations.filter((r) => r.status === 'confirmed');
    const cancelled = registrations.filter((r) => r.status === 'cancelled');

    return (
        <div className="animate-fade-in space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="page-title">My Bookings</h1>
                    <p className="text-muted-foreground text-sm mt-1">
                        You have {confirmed.length} active booking{confirmed.length !== 1 ? 's' : ''}
                    </p>
                </div>
                <Link to="/events" className="btn-primary text-sm px-4 py-2">
                    Browse Events
                </Link>
            </div>

            {registrations.length === 0 ? (
                <div className="card p-10">
                    <div className="empty-state">
                        <Ticket className="empty-state-icon" />
                        <h3 className="empty-state-title">No bookings yet</h3>
                        <p className="empty-state-text">Browse events and register for ones you like.</p>
                        <Link to="/events" className="text-primary hover:underline text-sm font-medium">Browse Events</Link>
                    </div>
                </div>
            ) : (
                <>
                    {/* Upcoming Bookings */}
                    {confirmed.length > 0 && (
                        <div className="space-y-4">
                            <h2 className="text-lg font-semibold flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-emerald-500" />
                                Active Bookings
                            </h2>
                            <div className="grid gap-4">
                                {confirmed.map((reg) => {
                                    const event = reg.event || {};
                                    return (
                                        <div key={reg.id} className="card p-0 overflow-hidden card-hover">
                                            <div className="flex flex-col sm:flex-row">
                                                {/* Ticket-style left accent */}
                                                <div className="hidden sm:flex flex-col items-center justify-center w-16 bg-gradient-to-b from-indigo-500 to-purple-600 text-white p-3">
                                                    <Ticket className="h-5 w-5 mb-1" />
                                                    <span className="text-[10px] font-semibold uppercase tracking-wider text-center leading-tight">Booked</span>
                                                </div>

                                                {/* Content */}
                                                <div className="flex-1 p-4 sm:p-5">
                                                    <div className="flex items-start justify-between gap-3">
                                                        <div className="flex-1 min-w-0">
                                                            <Link to={`/events/${event.id}`} className="text-base font-semibold hover:text-primary transition-colors">
                                                                {event.title}
                                                            </Link>
                                                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm text-muted-foreground">
                                                                <span className="flex items-center gap-1.5">
                                                                    <Calendar className="h-3.5 w-3.5" />
                                                                    {event.start_datetime
                                                                        ? new Date(event.start_datetime).toLocaleDateString('en-US', {
                                                                            weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
                                                                        })
                                                                        : ''}
                                                                </span>
                                                                <span className="flex items-center gap-1.5">
                                                                    <MapPin className="h-3.5 w-3.5" />
                                                                    {event.venue_city || event.venue_name || 'Online'}
                                                                </span>
                                                            </div>
                                                            <div className="flex flex-wrap items-center gap-3 mt-3">
                                                                {event.category && (
                                                                    <span className="text-[11px] font-medium text-muted-foreground bg-muted px-2 py-1 rounded-md">
                                                                        {event.category.name}
                                                                    </span>
                                                                )}
                                                                <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                                                                    <Clock className="h-3 w-3" />
                                                                    Booked {new Date(reg.registered_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                                                </span>
                                                            </div>
                                                        </div>

                                                        <div className="flex flex-col items-end gap-2 flex-shrink-0">
                                                            <span className="badge-green">Confirmed</span>
                                                            <button onClick={() => handleCancel(event.id)}
                                                                className="flex items-center gap-1 text-xs font-medium text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 px-2.5 py-1.5 rounded-lg transition-colors">
                                                                <XCircle className="h-3.5 w-3.5" /> Cancel
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Cancelled Bookings */}
                    {cancelled.length > 0 && (
                        <div className="space-y-4">
                            <h2 className="text-lg font-semibold flex items-center gap-2 text-muted-foreground">
                                <XCircle className="h-4 w-4" />
                                Cancelled ({cancelled.length})
                            </h2>
                            <div className="grid gap-4">
                                {cancelled.map((reg) => {
                                    const event = reg.event || {};
                                    return (
                                        <div key={reg.id} className="card p-4 sm:p-5 opacity-60">
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="flex-1 min-w-0">
                                                    <Link to={`/events/${event.id}`} className="text-base font-semibold hover:text-primary transition-colors">
                                                        {event.title}
                                                    </Link>
                                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm text-muted-foreground">
                                                        <span className="flex items-center gap-1.5">
                                                            <Calendar className="h-3.5 w-3.5" />
                                                            {event.start_datetime
                                                                ? new Date(event.start_datetime).toLocaleDateString('en-US', {
                                                                    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
                                                                })
                                                                : ''}
                                                        </span>
                                                        <span className="flex items-center gap-1.5">
                                                            <MapPin className="h-3.5 w-3.5" />
                                                            {event.venue_city || event.venue_name || 'Online'}
                                                        </span>
                                                    </div>
                                                </div>
                                                <span className="badge-red">Cancelled</span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
