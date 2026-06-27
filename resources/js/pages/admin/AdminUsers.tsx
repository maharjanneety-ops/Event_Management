import { useState, useEffect } from 'react';
import api from '@/services/api';
import { Shield, User, Ban, CheckCircle } from 'lucide-react';

export default function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = () => {
        setLoading(true);
        api.get('/admin/users').then((res) => {
            setUsers(res.data.data || []);
        }).catch(() => {}).finally(() => setLoading(false));
    };

    useEffect(() => { fetchUsers(); }, []);

    const toggleStatus = async (user, newStatus) => {
        if (!confirm(`Are you sure you want to ${newStatus} this user?`)) return;
        try {
            await api.put(`/admin/users/${user.id}`, { status: newStatus });
            fetchUsers();
        } catch (err) {
            alert('Failed to update user status.');
        }
    };

    if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;

    return (
        <div>
            <h1 className="page-title mb-6">User Management</h1>
            <div className="card-table">
                <table className="w-full">
                    <thead>
                        <tr className="border-b bg-muted/50">
                            <th className="text-left px-4 py-3 text-sm font-medium">User</th>
                            <th className="text-left px-4 py-3 text-sm font-medium">Role</th>
                            <th className="text-left px-4 py-3 text-sm font-medium">Status</th>
                            <th className="text-left px-4 py-3 text-sm font-medium">Joined</th>
                            <th className="text-right px-4 py-3 text-sm font-medium">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((u) => (
                            <tr key={u.id} className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                                            {u.avatar ? <img src={u.avatar} alt="" className="w-full h-full rounded-full object-cover" /> : <User className="h-4 w-4 text-muted-foreground" />}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">{u.name}</p>
                                            <p className="text-xs text-muted-foreground">{u.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-3">
                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                        u.role === 'super_admin' ? 'bg-purple-100 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400' :
                                        u.role === 'organizer' ? 'bg-blue-100 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400'
                                    }`}>
                                        <Shield className="h-3 w-3" />
                                        {u.role.replace('_', ' ')}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <span className={u.status === 'active' ? 'badge-green' : u.status === 'suspended' ? 'badge-yellow' : 'badge-red'}>{u.status}</span>
                                </td>
                                <td className="px-4 py-3 text-sm text-muted-foreground">{new Date(u.created_at).toLocaleDateString()}</td>
                                <td className="px-4 py-3 text-right">
                                    <div className="flex gap-1 justify-end">
                                        {u.status === 'active' ? (
                                            <button onClick={() => toggleStatus(u, 'suspended')}
                                                className="btn-secondary text-xs px-2.5 py-1.5 text-yellow-600 border-yellow-300 hover:bg-yellow-50 dark:hover:bg-yellow-950/30">
                                                <Ban className="h-3 w-3" /> Suspend
                                            </button>
                                        ) : (
                                            <button onClick={() => toggleStatus(u, 'active')}
                                                className="btn-secondary text-xs px-2.5 py-1.5 text-green-600 border-green-300 hover:bg-green-50 dark:hover:bg-green-950/30">
                                                <CheckCircle className="h-3 w-3" /> Activate
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {users.length === 0 && <div className="text-center py-12 text-sm text-muted-foreground">No users found.</div>}
            </div>
        </div>
    );
}
