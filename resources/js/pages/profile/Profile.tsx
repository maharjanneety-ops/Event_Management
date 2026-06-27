import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import api from '@/services/api';
import { Camera, Save, User } from 'lucide-react';

export default function Profile() {
    const { user, token } = useAuth();
    const [form, setForm] = useState({ name: '', phone: '', bio: '', location: '', timezone: '' });
    const [avatar, setAvatar] = useState(null);
    const [preview, setPreview] = useState(null);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            setForm({
                name: user.name || '',
                phone: user.phone || '',
                bio: user.bio || '',
                location: user.location || '',
                timezone: user.timezone || '',
            });
            setPreview(user.avatar);
        }
    }, [user]);

    const handleAvatarChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setAvatar(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setError('');
        try {
            const formData = new FormData();
            Object.entries(form).forEach(([key, value]) => {
                if (value) formData.append(key, value);
            });
            if (avatar) formData.append('avatar', avatar);
            formData.append('_method', 'PUT');

            const res = await api.post('/profile', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            setMessage('Profile updated successfully!');
            setPreview(res.data.data.avatar || preview);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update profile.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1 className="page-title mb-6">Profile</h1>
            {message && <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 px-4 py-3 rounded-xl mb-4 text-sm border border-emerald-100 dark:border-emerald-900/50"><Save className="h-4 w-4" />{message}</div>}
            {error && <div className="flex items-center gap-2 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 px-4 py-3 rounded-xl mb-4 text-sm border border-red-100 dark:border-red-900/50"><User className="h-4 w-4" />{error}</div>}

            <div className="card p-6">
                <div className="flex items-center gap-6 mb-6 pb-6 border-b border-border/50">
                    <div className="relative">
                        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center overflow-hidden ring-4 ring-background shadow-xl">
                            {preview ? (
                                <img src={preview} alt="Avatar" className="w-full h-full object-cover" />
                            ) : (
                                <User className="h-8 w-8 text-muted-foreground" />
                            )}
                        </div>
                        <label className="absolute bottom-0 right-0 bg-primary text-primary-foreground rounded-full p-1.5 cursor-pointer hover:bg-primary/90 transition-colors shadow-lg">
                            <Camera className="h-3 w-3" />
                            <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
                        </label>
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg">{user?.name}</h3>
                        <p className="text-sm text-muted-foreground">{user?.email}</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="label">Name</label>
                        <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="input" />
                    </div>
                    <div>
                        <label className="label">Email</label>
                        <input type="email" value={user?.email || ''} disabled
                            className="input bg-muted/50 cursor-not-allowed opacity-60" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="label">Phone</label>
                            <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                className="input" />
                        </div>
                        <div>
                            <label className="label">Timezone</label>
                            <input type="text" value={form.timezone} onChange={(e) => setForm({ ...form, timezone: e.target.value })}
                                className="input" placeholder="e.g. America/New_York" />
                        </div>
                    </div>
                    <div>
                        <label className="label">Location</label>
                        <input type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}
                            className="input" placeholder="City, Country" />
                    </div>
                    <div>
                        <label className="label">Bio</label>
                        <textarea rows={4} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })}
                            className="textarea" placeholder="Tell us about yourself..." />
                    </div>
                    <div className="pt-2">
                        <button type="submit" disabled={loading}
                            className="btn-primary">
                            <Save className="h-4 w-4" />
                            {loading ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
