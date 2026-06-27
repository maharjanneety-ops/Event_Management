import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import api from '@/services/api';
import { Users, Mail, User, Ticket } from 'lucide-react';

export default function Attendees() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [attendees, setAttendees] = useState([]);
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(`/events/${id}`).then((res) => setEvent(res.data.data)).catch(() => navigate('/my-events'));
        api.get(`/events/${id}/attendees`).then((res) => {
            setAttendees(res.data.data || []);
        }).catch(() => {}).finally(() => setLoading(false));
    }, [id, navigate]);

    if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-2">{event?.title || 'Event'}</h1>
            <p className="text-muted-foreground mb-6 flex items-center gap-2">
                <Users className="h-4 w-4" /> {attendees.length} attendee{attendees.length !== 1 ? 's' : ''}
            </p>

            {attendees.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl border">
                    <Users className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="font-semibold mb-2">No attendees yet</h3>
                    <p className="text-sm text-muted-foreground">When users register, they'll appear here.</p>
                </div>
            ) : (
                <div className="bg-white rounded-xl border overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b bg-muted/50">
                                <th className="text-left px-4 py-3 text-sm font-medium">Name</th>
                                <th className="text-left px-4 py-3 text-sm font-medium">Email</th>
                                <th className="text-left px-4 py-3 text-sm font-medium">Status</th>
                                <th className="text-left px-4 py-3 text-sm font-medium">Registered</th>
                                <th className="text-left px-4 py-3 text-sm font-medium">Ticket</th>
                            </tr>
                        </thead>
                        <tbody>
                            {attendees.map((reg) => {
                                const attendee = reg.user || {};
                                return (
                                    <tr key={reg.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2">
                                                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                                                    {attendee.avatar ? (
                                                        <img src={attendee.avatar} alt="" className="w-full h-full rounded-full object-cover" />
                                                    ) : (
                                                        <User className="h-4 w-4 text-muted-foreground" />
                                                    )}
                                                </div>
                                                <span className="text-sm font-medium">{attendee.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-sm text-muted-foreground">
                                            <span className="flex items-center gap-1"><Mail className="h-3 w-3" /> {attendee.email}</span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                                reg.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                            }`}>{reg.status}</span>
                                        </td>
                                        <td className="px-4 py-3 text-sm text-muted-foreground">
                                            {new Date(reg.registered_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-4 py-3">
                                            {reg.status === 'confirmed' && reg.ticket_qr ? (
                                                <div className="flex items-center gap-1.5">
                                                    <Ticket className="h-3.5 w-3.5 text-primary" />
                                                    <code className="text-xs font-mono bg-muted px-2 py-0.5 rounded">{reg.ticket_qr}</code>
                                                </div>
                                            ) : (
                                                <span className="text-xs text-muted-foreground">—</span>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
