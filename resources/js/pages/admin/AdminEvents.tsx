import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '@/services/api';
import { Calendar, MapPin, Users, Search } from 'lucide-react';

export default function AdminEvents() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState('');

    const fetchEvents = () => {
        setLoading(true);
        const params = new URLSearchParams();
        if (status) params.append('status', status);
        api.get(`/admin/events?${params.toString()}`).then((res) => {
            setEvents(res.data.data || []);
        }).catch(() => {}).finally(() => setLoading(false));
    };

    useEffect(() => { fetchEvents(); }, [status]);

    const statusColors = {
        draft: 'bg-yellow-100 text-yellow-700',
        published: 'bg-green-100 text-green-700',
        cancelled: 'bg-red-100 text-red-700',
        completed: 'bg-blue-100 text-blue-700',
    };

    if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">All Events</h1>
                <select value={status} onChange={(e) => setStatus(e.target.value)}
                    className="select w-auto min-w-[140px]">
                    <option value="">All Statuses</option>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="completed">Completed</option>
                </select>
            </div>

            <div className="card-table">
                <table className="w-full">
                    <thead>
                        <tr className="border-b bg-muted/50">
                            <th className="text-left px-4 py-3 text-sm font-medium">Event</th>
                            <th className="text-left px-4 py-3 text-sm font-medium">Organizer</th>
                            <th className="text-left px-4 py-3 text-sm font-medium">Status</th>
                            <th className="text-left px-4 py-3 text-sm font-medium">Attendees</th>
                            <th className="text-left px-4 py-3 text-sm font-medium">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.map((event) => (
                            <tr key={event.id} className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
                                <td className="px-4 py-3">
                                    <Link to={`/events/${event.id}`} className="text-sm font-medium hover:text-primary transition-colors">{event.title}</Link>
                                </td>
                                <td className="px-4 py-3 text-sm text-muted-foreground">{event.organizer?.name}</td>
                                <td className="px-4 py-3">
                                    <span className={statusColors[event.status] || 'badge-gray'}>{event.status}</span>
                                </td>
                                <td className="px-4 py-3 text-sm text-muted-foreground">{event.registered_count}/{event.max_attendees || '∞'}</td>
                                <td className="px-4 py-3 text-sm text-muted-foreground">{new Date(event.start_datetime).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {events.length === 0 && <div className="text-center py-12 text-sm text-muted-foreground">No events found.</div>}
            </div>
        </div>
    );
}
