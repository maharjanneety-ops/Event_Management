import { useState, useEffect } from 'react';
import api from '@/services/api';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';

export default function AdminCategories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [showNew, setShowNew] = useState(false);
    const [form, setForm] = useState({ name: '', description: '', icon: '', color: '', is_active: true });
    const [editForm, setEditForm] = useState({ name: '', description: '', icon: '', color: '', is_active: true });

    const fetchCategories = () => {
        setLoading(true);
        api.get('/categories').then((res) => {
            setCategories(res.data.data || []);
        }).catch(() => {}).finally(() => setLoading(false));
    };

    useEffect(() => { fetchCategories(); }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await api.post('/categories', form);
            setShowNew(false);
            setForm({ name: '', description: '', icon: '', color: '', is_active: true });
            fetchCategories();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to create category.');
        }
    };

    const handleUpdate = async (id) => {
        try {
            await api.put(`/categories/${id}`, editForm);
            setEditingId(null);
            fetchCategories();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to update category.');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this category?')) return;
        try {
            await api.delete(`/categories/${id}`);
            fetchCategories();
        } catch (err) {
            alert('Failed to delete category.');
        }
    };

    const startEdit = (cat) => {
        setEditingId(cat.id);
        setEditForm({ name: cat.name, description: cat.description || '', icon: cat.icon || '', color: cat.color || '', is_active: cat.is_active });
    };

    if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold">Categories</h1>
                <button onClick={() => setShowNew(true)}
                    className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors">
                    <Plus className="h-4 w-4" /> Add Category
                </button>
            </div>

            {showNew && (
                <form onSubmit={handleCreate} className="bg-white rounded-xl border p-4 mb-4">
                    <h3 className="font-semibold mb-3">New Category</h3>
                    <div className="grid grid-cols-2 gap-3">
                        <input type="text" placeholder="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
                        <input type="text" placeholder="Icon (emoji)" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })}
                            className="px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
                        <div className="col-span-2">
                            <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                                className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" rows={2} />
                        </div>
                        <div className="col-span-2 flex gap-2">
                            <button type="submit" className="flex items-center gap-1 bg-primary text-primary-foreground px-3 py-1.5 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors">
                                <Save className="h-3 w-3" /> Save
                            </button>
                            <button type="button" onClick={() => setShowNew(false)}
                                className="flex items-center gap-1 border px-3 py-1.5 rounded-md text-sm hover:bg-muted transition-colors">
                                <X className="h-3 w-3" /> Cancel
                            </button>
                        </div>
                    </div>
                </form>
            )}

            <div className="bg-white rounded-xl border overflow-hidden">
                <table className="w-full">
                    <thead>
                        <tr className="border-b bg-muted/50">
                            <th className="text-left px-4 py-3 text-sm font-medium">Name</th>
                            <th className="text-left px-4 py-3 text-sm font-medium">Description</th>
                            <th className="text-left px-4 py-3 text-sm font-medium">Status</th>
                            <th className="text-right px-4 py-3 text-sm font-medium">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map((cat) => (
                            <tr key={cat.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                                {editingId === cat.id ? (
                                    <td colSpan={4} className="px-4 py-3">
                                        <div className="grid grid-cols-3 gap-3">
                                            <input type="text" value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                                className="px-2 py-1.5 border rounded-md text-sm" />
                                            <input type="text" value={editForm.icon} onChange={(e) => setEditForm({ ...editForm, icon: e.target.value })}
                                                className="px-2 py-1.5 border rounded-md text-sm" placeholder="Icon" />
                                            <div className="flex gap-1">
                                                <button onClick={() => handleUpdate(cat.id)}
                                                    className="flex items-center gap-1 bg-primary text-primary-foreground px-2 py-1.5 rounded-md text-xs">
                                                    <Save className="h-3 w-3" /> Save
                                                </button>
                                                <button onClick={() => setEditingId(null)}
                                                    className="flex items-center gap-1 border px-2 py-1.5 rounded-md text-xs">
                                                    <X className="h-3 w-3" /> Cancel
                                                </button>
                                            </div>
                                        </div>
                                    </td>
                                ) : (
                                    <>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2">
                                                <span>{cat.icon}</span>
                                                <span className="text-sm font-medium">{cat.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-sm text-muted-foreground truncate max-w-xs">{cat.description}</td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${cat.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                {cat.is_active ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <div className="flex gap-1 justify-end">
                                                <button onClick={() => startEdit(cat)}
                                                    className="p-1.5 hover:bg-muted rounded-md transition-colors">
                                                    <Edit2 className="h-3.5 w-3.5 text-muted-foreground" />
                                                </button>
                                                <button onClick={() => handleDelete(cat.id)}
                                                    className="p-1.5 hover:bg-red-50 rounded-md transition-colors">
                                                    <Trash2 className="h-3.5 w-3.5 text-red-500" />
                                                </button>
                                            </div>
                                        </td>
                                    </>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
                {categories.length === 0 && <div className="text-center py-12 text-sm text-muted-foreground">No categories found.</div>}
            </div>
        </div>
    );
}
