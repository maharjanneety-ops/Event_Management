import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import api from '@/services/api';
import { Calendar, MapPin, DollarSign, Users, Image, Send, Star } from 'lucide-react';

export default function CreateEvent() {
    const { isOrganizer, isSuperAdmin } = useAuth();
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState({
        title: '', description: '', category_id: '', venue_name: '', venue_address: '',
        venue_city: '', venue_country: '', start_datetime: '', end_datetime: '',
        timezone: '', max_attendees: 0, status: 'draft', is_featured: false, price: 0,
    });
    const [coverImage, setCoverImage] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        api.get('/categories').then((res) => setCategories(res.data.data || [])).catch(() => {});
    }, []);

    if (!isOrganizer && !isSuperAdmin) {
        return <div className="text-center py-12"><p className="text-muted-foreground">Only organizers can create events.</p></div>;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const formData = new FormData();
            Object.entries(form).forEach(([key, value]) => {
                if (value !== '' && value !== null) formData.append(key, value);
            });
            if (coverImage) formData.append('cover_image', coverImage);

            const res = await api.post('/events', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            navigate('/my-events');
        } catch (err) {
            const errors = err.response?.data?.errors;
            if (errors) {
                setError(Object.values(errors).flat().join(', '));
            } else {
                setError(err.response?.data?.message || 'Failed to create event.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1 className="page-title mb-6">Create Event</h1>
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
                        <div className="col-span-2">
                            <label className="label">Address</label>
                            <input type="text" value={form.venue_address} onChange={(e) => setForm({ ...form, venue_address: e.target.value })}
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
                            <label className="label">Start Date & Time</label>
                            <input type="datetime-local" required value={form.start_datetime} onChange={(e) => setForm({ ...form, start_datetime: e.target.value })}
                                className="input" />
                        </div>
                        <div>
                            <label className="label">End Date & Time</label>
                            <input type="datetime-local" required value={form.end_datetime} onChange={(e) => setForm({ ...form, end_datetime: e.target.value })}
                                className="input" />
                        </div>
                        <div>
                            <label className="label">Timezone</label>
                            <input type="text" value={form.timezone} onChange={(e) => setForm({ ...form, timezone: e.target.value })}
                                className="input" placeholder="America/New_York" />
                        </div>
                    </div>
                </div>

                <div className="border-t border-border/50 pt-6">
                    <h3 className="font-semibold mb-4 flex items-center gap-2"><Users className="h-4 w-4 text-muted-foreground" /> Capacity & Pricing</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="label">Max Attendees (0 = unlimited)</label>
                            <input type="number" min="0" value={form.max_attendees} onChange={(e) => setForm({ ...form, max_attendees: parseInt(e.target.value) || 0 })}
                                className="input" />
                        </div>
                        <div>
                            <label className="label">Price ($)</label>
                            <div className="relative">
                                <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <input type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value) || 0 })}
                                    className="input pl-10" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-border/50 pt-6">
                    <h3 className="font-semibold mb-4 flex items-center gap-2"><Star className="h-4 w-4 text-muted-foreground" /> Featured</h3>
                    <label className="flex items-center gap-3 cursor-pointer">
                        <button type="button" onClick={() => setForm({ ...form, is_featured: !form.is_featured })}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${form.is_featured ? 'bg-yellow-400' : 'bg-muted'}`}>
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${form.is_featured ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                        <span className="text-sm">Feature this event (highlight on listings)</span>
                    </label>
                </div>

                <div className="border-t border-border/50 pt-6">
                    <h3 className="font-semibold mb-4 flex items-center gap-2"><Image className="h-4 w-4 text-muted-foreground" /> Cover Image</h3>
                    <input type="file" accept="image/*" onChange={(e) => setCoverImage(e.target.files?.[0] || null)}
                        className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90 file:cursor-pointer cursor-pointer" />
                </div>

                <div className="border-t border-border/50 pt-6 flex items-center gap-2">
                    <button type="submit" disabled={loading}
                        className="btn-primary">
                        <Send className="h-4 w-4" />
                        {loading ? 'Creating...' : 'Create Event'}
                    </button>
                </div>
            </form>
        </div>
    );
}
