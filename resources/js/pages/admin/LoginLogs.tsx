import { useState, useEffect } from 'react';
import api from '@/services/api';
import { LogIn, User, Monitor, Globe, Clock } from 'lucide-react';

export default function LoginLogs() {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/login-logs').then((res) => {
            setLogs(res.data.data || []);
        }).catch(() => {}).finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">Login Logs</h1>
            <div className="bg-white rounded-xl border overflow-hidden">
                {logs.length === 0 ? (
                    <div className="text-center py-12">
                        <LogIn className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">No login logs yet.</p>
                    </div>
                ) : (
                    <div className="divide-y">
                        {logs.map((log) => (
                            <div key={log.id} className="p-4 hover:bg-muted/30 transition-colors">
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <User className="h-4 w-4 text-muted-foreground" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 text-sm">
                                            <span className="font-medium">{log.user?.name || 'Unknown'}</span>
                                            <span className="text-muted-foreground">•</span>
                                            <span className="text-muted-foreground">{log.user?.email}</span>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-muted-foreground">
                                            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Login: {log.login_at ? new Date(log.login_at).toLocaleString() : '-'}</span>
                                            {log.logout_at && <span>Logout: {new Date(log.logout_at).toLocaleString()}</span>}
                                            <span className="flex items-center gap-1"><Monitor className="h-3 w-3" /> {log.browser || '-'}</span>
                                            <span className="flex items-center gap-1">{log.os || '-'}</span>
                                            {log.ip_address && <span className="flex items-center gap-1"><Globe className="h-3 w-3" /> {log.ip_address}</span>}
                                            {log.location && <span>{log.location}</span>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
