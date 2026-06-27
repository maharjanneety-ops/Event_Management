import { useState, useEffect } from 'react';
import api from '@/services/api';
import { Bell, Palette, Globe, Save } from 'lucide-react';

export default function Settings() {
    const [settings, setSettings] = useState({
        email_notifications: true,
        push_notifications: true,
        theme: 'system',
        language: 'en',
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        api.get('/settings').then((res) => {
            const data = res.data.data || {};
            setSettings({
                email_notifications: data.email_notifications ?? true,
                push_notifications: data.push_notifications ?? true,
                theme: data.theme || 'system',
                language: data.language || 'en',
            });
        }).catch(() => {});
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setError('');
        try {
            await api.post('/settings', settings);
            setMessage('Settings saved successfully!');
        } catch (err) {
            setError('Failed to save settings.');
        } finally {
            setLoading(false);
        }
    };

    const toggle = (key) => setSettings({ ...settings, [key]: !settings[key] });

    return (
        <div>
            <h1 className="page-title mb-6">Settings</h1>
            {message && <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 px-4 py-3 rounded-xl mb-4 text-sm border border-emerald-100 dark:border-emerald-900/50"><Save className="h-4 w-4" />{message}</div>}
            {error && <div className="flex items-center gap-2 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 px-4 py-3 rounded-xl mb-4 text-sm border border-red-100 dark:border-red-900/50"><Bell className="h-4 w-4" />{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="card p-6">
                    <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border/50">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Bell className="h-4 w-4 text-primary" />
                        </div>
                        <h3 className="font-semibold">Notifications</h3>
                    </div>
                    <div className="space-y-4">
                        <label className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/30 transition-colors">
                            <span className="text-sm font-medium">Email notifications</span>
                            <button type="button" onClick={() => toggle('email_notifications')}
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.email_notifications ? 'bg-primary' : 'bg-muted'}`}>
                                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.email_notifications ? 'translate-x-6' : 'translate-x-1'}`} />
                            </button>
                        </label>
                        <label className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/30 transition-colors">
                            <span className="text-sm font-medium">Push notifications</span>
                            <button type="button" onClick={() => toggle('push_notifications')}
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.push_notifications ? 'bg-primary' : 'bg-muted'}`}>
                                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.push_notifications ? 'translate-x-6' : 'translate-x-1'}`} />
                            </button>
                        </label>
                    </div>
                </div>

                <div className="card p-6">
                    <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border/50">
                        <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
                            <Palette className="h-4 w-4 text-purple-600" />
                        </div>
                        <h3 className="font-semibold">Appearance</h3>
                    </div>
                    <div className="space-y-3">
                        <label className="label">Theme</label>
                        <div className="flex gap-2">
                            {[
                                { value: 'light', label: 'Light' },
                                { value: 'dark', label: 'Dark' },
                                { value: 'system', label: 'System' },
                            ].map((option) => (
                                <button key={option.value} type="button" onClick={() => setSettings({ ...settings, theme: option.value })}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-200 ${settings.theme === option.value ? 'bg-primary text-primary-foreground border-primary shadow-sm' : 'border-border hover:bg-accent text-muted-foreground'}`}>
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="card p-6">
                    <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border/50">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                            <Globe className="h-4 w-4 text-emerald-600" />
                        </div>
                        <h3 className="font-semibold">Language</h3>
                    </div>
                    <select value={settings.language} onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                        className="select">
                        <option value="en">English</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                        <option value="de">German</option>
                    </select>
                </div>

                <button type="submit" disabled={loading}
                    className="btn-primary">
                    <Save className="h-4 w-4" />
                    {loading ? 'Saving...' : 'Save Settings'}
                </button>
            </form>
        </div>
    );
}
