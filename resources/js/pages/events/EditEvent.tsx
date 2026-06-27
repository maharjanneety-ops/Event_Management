import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '@/services/api';
import { Save } from 'lucide-react';

export default function EditEvent() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        Promise.all([
            api.get('/categories'),
            api.get(`/events/${id}`),
        ]).then(([catRes, eventRes]) => {
            setCategories(catRes.data.data || []);

            const event = eventRes.data.data;
            const formatDate = (d) => d ? new Date(d).toISOString().slice(0, 16) : '';
            setForm({
                title: event.title || '',
                description: event.description || '',
                category_id: event.category_id || '',
                venue_name: event.venue_name || '',
                venue_address: event.venue_address || '',
                venue_city: event.venue_city || '',
                venue_country: event.venue_country || '',
                start_datetime: formatDate(event.start_datetime),
                end_datetime: formatDate(event.end_datetime),
                timezone: event.timezone || '',
                max_attendees: event.max_attendees || 0,
                status: event.status || 'draft',
                is_featured: event.is_featured || false,
                price: event.price || 0,
            });
        }).catch(() => navigate('/my-events'))
        .finally(() => setFetching(false));
    }, [id, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const formData = new FormData();
            Object.entries(form).forEach(([key, value]) => {
                if (value !== '' && value !== null) formData.append(key, value);
            });
            formData.append('_method', 'PUT');

            await api.post(`/events/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            navigate('/my-events');
        } catch (err) {
            const errors = err.response?.data?.errors;
            setError(errors ? Object.values(errors).flat().join(', ') : 'Failed to update event.');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;
    if (!form) return null;

    return (
        <div>
            <h1 className="page-title mb-6">Edit Event</h1>
            {error && <div className="bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 px-4 py-3 rounded-xl mb-4 text-sm border border-red-100 dark:border-red-900/50">{error}</div>}

            <form onSubmit={handleSubmit} className="card p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                        <label className="label">Title</label>
                        <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                            className="input" />
                    </div>
                    <div className="col-span-2">
                        <label className="label">Description</label>
                        <textarea required rows={5} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                            className="textarea" />
                    </div>
                    <div>
                        <label className="label">Category</label>
                        <select required value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                            className="select">
                            <option value="">Select category</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="label">Status</label>
                        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
                            className="select">
                            <option value="draft">Draft</option>
                            <option value="published">Published</option>
                            <option value="cancelled">Cancelled</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>
                </div>

                <div className="border-t border-border/50 pt-6">
                    <h3 className="font-semibold mb-4 flex items-center gap-2"><MapPin className="h-4 w-4 text-muted-foreground" /> Venue</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className="label">Venue Name</label>
                            <input type="text" required value={form.venue_name} onChange={(e) => setForm({ ...form, venue_name: e.target.value })}
                                className="input" />
                        </div>
                        <div>
                            <label className="label">City</label>
                            <input type="text" value={form.venue_city} onChange={(e) => setForm({ ...form, venue_city: e.target.value })}
                                className="input" />
                        </div>
                        <div>
                            <label className="label">Country</label>
                            <input type="text" value={form.venue_country} onChange={(e) => setForm({ ...form, venue_country: e.target.value })}
                                className="input" />
                        </div>
                    </div>
                </div>

                <div className="border-t border-border/50 pt-6">
                    <h3 className="font-semibold mb-4 flex items-center gap-2"><Calendar className="h-4 w-4 text-muted-foreground" /> Date & Time</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="label">Start</label>
                            <input type="datetime-local" required value={form.start_datetime} onChange={(e) => setForm({ ...form, start_datetime: e.target.value })}
                                className="input" />
                        </div>
                        <div>
                            <label className="label">End</label>
                            <input type="datetime-local" required value={form.end_datetime} onChange={(e) => setForm({ ...form, end_datetime: e.target.value })}
                                className="input" />
                        </div>
                    </div>
                </div>

                <div className="border-t border-border/50 pt-6">
                    <h3 className="font-semibold mb-4 flex items-center gap-2"><Users className="h-4 w-4 text-muted-foreground" /> Capacity & Pricing</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="label">Max Attendees</label>
                            <input type="number" min="0" value={form.max_attendees} onChange={(e) => setForm({ ...form, max_attendees: parseInt(e.target.value) || 0 })}
                                className="input" />
                        </div>
                        <div>
                            <label className="label">Price ($)</label>
                            <input type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value) || 0 })}
                                className="input" />
                        </div>
                    </div>
                </div>

                <div className="border-t border-border/50 pt-6">
                    <button type="submit" disabled={loading}
                        className="btn-primary">
                        <Save className="h-4 w-4" />
                        {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>
            </form>
        </div>
    );
}
