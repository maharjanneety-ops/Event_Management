import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import api from '@/services/api';
import { Plus, Edit, Trash2, Calendar, MapPin, Users } from 'lucide-react';

export default function MyEvents() {
    const { isOrganizer, isSuperAdmin } = useAuth();
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    const canManage = isOrganizer || isSuperAdmin;

    useEffect(() => {
        if (!canManage) return;
        api.get('/events').then((res) => {
            setEvents(res.data.data || []);
        }).catch(() => {}).finally(() => setLoading(false));
    }, [canManage]);

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this event?')) return;
        try {
            await api.delete(`/events/${id}`);
            setEvents(events.filter((e) => e.id !== id));
        } catch (err) {
            alert('Failed to delete event.');
        }
    };

    if (!canManage) {
        return <div className="empty-state"><p className="text-muted-foreground">You need to be an organizer to access this page.</p></div>;
    }

    if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;

    const statusColors = {
        draft: 'badge-yellow',
        published: 'badge-green',
        cancelled: 'badge-red',
        completed: 'badge-blue',
    };

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">My Events</h1>
                <Link to="/my-events/create" className="btn-primary">
                    <Plus className="h-4 w-4" /> Create Event
                </Link>
            </div>

            {events.length === 0 ? (
                <div className="card-container p-10">
                    <div className="empty-state">
                        <Calendar className="empty-state-icon" />
                        <h3 className="empty-state-title">No events yet</h3>
                        <p className="empty-state-text">Create your first event to get started.</p>
                        <Link to="/my-events/create" className="text-primary hover:underline text-sm font-medium">Create Event</Link>
                    </div>
                </div>
            ) : (
                <div className="space-y-3">
                    {events.map((event, i) => {
                        const catColor = event.category?.color || '#6366f1';
                        const capacityPercent = event.max_attendees > 0
                            ? Math.min((event.registered_count / event.max_attendees) * 100, 100)
                            : Math.min(event.registered_count * 8, 100);
                        const isFull = event.max_attendees > 0 && event.registered_count >= event.max_attendees;
                        return (
                        <div key={event.id}
                            className="group bg-card rounded-2xl border border-border/50 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 card-hover overflow-hidden animate-fade-in-up"
                            style={{ animationDelay: `${i * 0.05}s` }}>
                            <div className="p-4 flex items-start gap-4">
                                <div className="relative w-24 h-24 rounded-xl flex-shrink-0 overflow-hidden ring-1 ring-black/5">
                                    {event.cover_image ? (
                                        <img src={event.cover_image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center">
                                            <Calendar className="h-8 w-8" style={{ color: `${catColor}40` }} />
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                                    {isFull && (
                                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                            <span className="text-[10px] font-bold text-white uppercase tracking-wider">Full</span>
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="min-w-0">
                                            <h3 className="font-semibold truncate group-hover:text-primary transition-colors">{event.title}</h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium ${
                                                    event.status === 'published' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400' :
                                                    event.status === 'draft' ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400' :
                                                    event.status === 'cancelled' ? 'bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400' :
                                                    'bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400'
                                                }`}>
                                                    {event.status}
                                                </span>
                                                {event.category && (
                                                    <span className="text-[11px] text-muted-foreground" style={{ color: catColor }}>
                                                        {event.category.name}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex gap-1 flex-shrink-0">
                                            <Link to={`/my-events/${event.id}/edit`}
                                                className="p-2 rounded-lg hover:bg-accent text-muted-foreground hover:text-foreground transition-all">
                                                <Edit className="h-4 w-4" />
                                            </Link>
                                            <button onClick={() => handleDelete(event.id)}
                                                className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 text-red-400 hover:text-red-500 transition-all">
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-muted-foreground">
                                        <span className="flex items-center gap-1.5">
                                            <MapPin className="h-3 w-3" /> {event.venue_city || event.venue_name || 'Online'}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <Users className="h-3 w-3" /> {event.registered_count}/{event.max_attendees || '∞'}
                                        </span>
                                        {event.start_datetime && (
                                            <span className="flex items-center gap-1.5">
                                                <Calendar className="h-3 w-3" />
                                                {new Date(event.start_datetime).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </span>
                                        )}
                                    </div>
                                    <div className="mt-2 flex items-center gap-2">
                                        <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden max-w-[120px]">
                                            <div className={`h-full rounded-full transition-all ${
                                                isFull ? 'bg-red-500' : capacityPercent > 80 ? 'bg-orange-500' : 'bg-primary/60'
                                            }`} style={{ width: `${capacityPercent}%` }} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
