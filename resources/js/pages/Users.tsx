import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '@/services/api';
import { Users as UsersIcon, MapPin, Shield, Calendar } from 'lucide-react';

export default function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/users').then((res) => {
            setUsers(res.data.data || []);
        }).catch(() => {}).finally(() => setLoading(false));
    }, []);

    const roleBadge = (role: string) => {
        const styles: Record<string, string> = {
            super_admin: 'bg-purple-100 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400',
            organizer: 'bg-blue-100 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400',
            user: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400',
        };
        return styles[role] || styles.user;
    };

    if (loading) return (
        <div className="space-y-6 animate-fade-in">
            <div className="h-8 w-48 skeleton mb-6" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="h-32 rounded-2xl skeleton" />
                ))}
            </div>
        </div>
    );

    return (
        <div className="animate-fade-in space-y-6">
            {/* Header */}
            <div>
                <h1 className="page-title">Community</h1>
                <p className="text-muted-foreground text-sm mt-1">
                    {users.length} active member{users.length !== 1 ? 's' : ''} on EventHub
                </p>
            </div>

            {users.length === 0 ? (
                <div className="card p-10">
                    <div className="empty-state">
                        <UsersIcon className="empty-state-icon" />
                        <h3 className="empty-state-title">No users found</h3>
                        <p className="empty-state-text">Be the first to join the community!</p>
                    </div>
                </div>
            ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {users.map((u: any) => (
                        <div key={u.id} className="card p-5 card-hover">
                            <div className="flex items-start gap-4">
                                {/* Avatar */}
                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xl font-bold text-white shadow-md flex-shrink-0">
                                    {u.avatar ? (
                                        <img src={u.avatar} alt={u.name} className="w-full h-full rounded-full object-cover" />
                                    ) : (
                                        u.name?.charAt(0)?.toUpperCase() || 'U'
                                    )}
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <h3 className="font-semibold truncate">{u.name}</h3>
                                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider ${roleBadge(u.role)}`}>
                                            <Shield className="h-2.5 w-2.5" />
                                            {u.role.replace('_', ' ')}
                                        </span>
                                    </div>

                                    {u.location && (
                                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                                            <MapPin className="h-3 w-3" /> {u.location}
                                        </p>
                                    )}

                                    {u.bio && (
                                        <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{u.bio}</p>
                                    )}

                                    <div className="flex items-center gap-3 mt-3 text-[11px] text-muted-foreground">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="h-3 w-3" /> Joined {new Date(u.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
