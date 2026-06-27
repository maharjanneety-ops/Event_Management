import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import api from '@/services/api';
import { Search, MapPin, Calendar, ArrowRight, Star, Filter, X, Sparkles, Heart } from 'lucide-react';

const categoryGradients: Record<string, string> = {
    conference: 'from-indigo-500/10 via-purple-500/10 to-pink-500/10',
    workshop: 'from-emerald-500/10 via-teal-500/10 to-cyan-500/10',
    meetup: 'from-amber-500/10 via-yellow-500/10 to-orange-500/10',
    seminar: 'from-violet-500/10 via-purple-500/10 to-fuchsia-500/10',
    webinar: 'from-cyan-500/10 via-sky-500/10 to-blue-500/10',
    networking: 'from-rose-500/10 via-red-500/10 to-pink-500/10',
    concert: 'from-pink-500/10 via-rose-500/10 to-purple-500/10',
    exhibition: 'from-yellow-500/10 via-amber-500/10 to-orange-500/10',
    sports: 'from-green-500/10 via-emerald-500/10 to-teal-500/10',
    charity: 'from-red-500/10 via-rose-500/10 to-pink-500/10',
};

const SkeletonCard = () => (
    <div className="bg-white dark:bg-white/5 rounded-2xl border border-border/50 overflow-hidden">
        <div className="h-48 skeleton" />
        <div className="p-5 space-y-3">
            <div className="h-4 w-24 skeleton" />
            <div className="h-5 w-48 skeleton" />
            <div className="h-4 w-32 skeleton" />
            <div className="flex justify-between">
                <div className="h-4 w-16 skeleton" />
                <div className="h-4 w-24 skeleton" />
            </div>
        </div>
    </div>
);

export default function BrowseEvents() {
    const { user } = useAuth();
    const [events, setEvents] = useState<any[]>([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showFilters, setShowFilters] = useState(false);
    const [page, setPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [favorites, setFavorites] = useState<Set<number>>(new Set());
    const [reviews, setReviews] = useState<Record<number, { avg: number; count: number }>>({});
    const [filters, setFilters] = useState({ search: '', category_id: '', city: '', date_from: '', date_to: '' });

    useEffect(() => {
        api.get('/categories').then((res) => setCategories(res.data.data || [])).catch(() => {});
    }, []);

    const fetchEvents = async (p = page) => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            Object.entries(filters).forEach(([key, value]) => {
                if (value) params.append(key, value);
            });
            params.append('page', p);
            const res = await api.get(`/events/all?${params.toString()}`);
            const data = res.data.data || [];
            setEvents(data);
            setLastPage(res.data.meta?.last_page || 1);
            setTotal(res.data.meta?.total || 0);
            setPage(res.data.meta?.current_page || p);

            // Fetch reviews and favorites for each event
            if (user) {
                const favRes = await api.get('/my-favorites');
                const favSet = new Set<number>((favRes.data.data || []).map((e: any) => e.id));
                setFavorites(favSet);
            }
            // Fetch average ratings
            data.forEach((event: any) => {
                api.get(`/events/${event.id}/reviews`).then((r) => {
                    const d = r.data.data;
                    setReviews((prev) => ({ ...prev, [event.id]: { avg: d.average_rating || 0, count: d.total_reviews || 0 } }));
                }).catch(() => {});
            });
        } catch {
            setEvents([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchEvents(1); }, []);

    const handleSearch = (e: any) => {
        e.preventDefault();
        fetchEvents(1);
    };

    const clearFilters = () => {
        setFilters({ search: '', category_id: '', city: '', date_from: '', date_to: '' });
        setTimeout(() => fetchEvents(1), 0);
    };

    const toggleFavorite = async (eventId: number, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!user) return;
        try {
            await api.post(`/events/${eventId}/favorite`);
            setFavorites((prev) => {
                const next = new Set(prev);
                if (next.has(eventId)) next.delete(eventId);
                else next.add(eventId);
                return next;
            });
        } catch {}
    };

    const hasFilters = Object.values(filters).some((v) => v);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            {/* Header */}
            <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-4">
                    <Sparkles className="h-4 w-4" />
                    Discover Events
                </div>
                <h1 className="text-3xl md:text-4xl font-bold mb-3">Find Your Next Experience</h1>
                <p className="text-muted-foreground max-w-xl mx-auto">
                    Browse conferences, workshops, meetups, and more. Filter by category, date, or location.
                </p>
            </div>

            {/* Search & Filters */}
            <div className="bg-card rounded-2xl border border-border/50 p-4 sm:p-6 mb-8 shadow-sm">
                <form onSubmit={handleSearch}>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <input type="text" placeholder="Search events, venues, cities..."
                                value={filters.search}
                                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                                className="w-full pl-11 pr-4 py-3 rounded-xl border input-ring text-sm bg-background" />
                        </div>
                        <div className="flex gap-2">
                            <select value={filters.category_id} onChange={(e) => setFilters({ ...filters, category_id: e.target.value })}
                                className="px-4 py-3 rounded-xl border input-ring text-sm bg-background min-w-[140px]">
                                <option value="">All Categories</option>
                                {categories.map((cat: any) => (
                                    <option key={cat.id} value={cat.id}>{cat.icon} {cat.name}</option>
                                ))}
                            </select>
                            <button type="submit"
                                className="btn-primary px-6 py-3 whitespace-nowrap">
                                <Search className="h-4 w-4" />
                                <span className="hidden sm:inline">Search</span>
                            </button>
                            <button type="button" onClick={() => setShowFilters(!showFilters)}
                                className={`px-4 py-3 rounded-xl border transition-all duration-200 ${
                                    showFilters || hasFilters ? 'bg-primary/10 border-primary/30 text-primary' : 'border-border hover:bg-accent text-muted-foreground'
                                }`}>
                                <Filter className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </form>

                {showFilters && (
                    <div className="mt-4 pt-4 border-t border-border/50 animate-fade-in">
                        <div className="grid sm:grid-cols-3 gap-3">
                            <div>
                                <label className="block text-xs font-medium text-muted-foreground mb-1.5">City</label>
                                <input type="text" placeholder="Any city" value={filters.city}
                                    onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                                    className="w-full px-3.5 py-2.5 rounded-xl border input-ring text-sm bg-background" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-muted-foreground mb-1.5">From Date</label>
                                <input type="date" value={filters.date_from}
                                    onChange={(e) => setFilters({ ...filters, date_from: e.target.value })}
                                    className="w-full px-3.5 py-2.5 rounded-xl border input-ring text-sm bg-background" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-muted-foreground mb-1.5">To Date</label>
                                <input type="date" value={filters.date_to}
                                    onChange={(e) => setFilters({ ...filters, date_to: e.target.value })}
                                    className="w-full px-3.5 py-2.5 rounded-xl border input-ring text-sm bg-background" />
                            </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                            <button onClick={() => fetchEvents(1)}
                                className="btn-primary text-sm px-5 py-2">
                                <Search className="h-4 w-4" /> Apply Filters
                            </button>
                            {hasFilters && (
                                <button onClick={clearFilters}
                                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border hover:bg-accent text-sm text-muted-foreground transition-all">
                                    <X className="h-4 w-4" /> Clear
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Results */}
            {loading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((i) => <SkeletonCard key={i} />)}
                </div>
            ) : events.length === 0 ? (
                <div className="text-center py-16 rounded-2xl border border-dashed border-border">
                    <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-xl font-semibold mb-2">No events found</h3>
                    <p className="text-muted-foreground mb-6">Try adjusting your search or filters.</p>
                    {hasFilters && (
                        <button onClick={clearFilters} className="btn-primary">
                            <X className="h-4 w-4" /> Clear Filters
                        </button>
                    )}
                </div>
            ) : (
                <>
                    <div className="flex items-center justify-between mb-6">
                        <p className="text-sm text-muted-foreground">
                            Showing <span className="font-medium text-foreground">{events.length}</span> of <span className="font-medium text-foreground">{total}</span> events
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {events.map((event, i) => {
                            const catSlug = event.category?.slug || '';
                            const catGradient = categoryGradients[catSlug] || 'from-primary/5 via-primary/10 to-primary/5';
                            const catColor = event.category?.color || '#6366f1';
                            return (
                            <Link key={event.id} to={`/events/${event.id}`}
                                className="group bg-card rounded-2xl border border-border/50 overflow-hidden hover:shadow-lg transition-all duration-300 card-hover animate-fade-in-up"
                                style={{ animationDelay: `${i * 0.05}s` }}>
                                <div className="relative h-48 bg-muted overflow-hidden">
                                    {event.cover_image ? (
                                        <img src={event.cover_image} alt={event.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    ) : (
                                        <div className={`w-full h-full bg-gradient-to-br ${catGradient} flex items-center justify-center`}>
                                            <Calendar className="h-12 w-12" style={{ color: `${catColor}40` }} />
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                                        {event.category && (
                                            <span className="px-2.5 py-1 rounded-full bg-white/90 dark:bg-card/90 backdrop-blur-sm text-xs font-medium shadow-sm"
                                                style={{ borderLeft: `3px solid ${catColor}` }}>
                                                {event.category.name}
                                            </span>
                                        )}
                                        {event.is_featured && (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-yellow-400/90 text-yellow-900 text-xs font-medium shadow-sm">
                                                <Star className="h-3 w-3" /> Featured
                                            </span>
                                        )}
                                    </div>
                                    <div className="absolute top-3 right-3 flex flex-col gap-2 items-end">
                                        <span className="px-2.5 py-1 rounded-full bg-white/90 dark:bg-card/90 backdrop-blur-sm text-xs font-semibold shadow-sm"
                                            style={{ color: event.price > 0 ? '#059669' : '#6366f1' }}>
                                            {event.price > 0 ? `$${event.price}` : 'Free'}
                                        </span>
                                        {user && (
                                            <button onClick={(e) => toggleFavorite(event.id, e)}
                                                className="p-2 rounded-full bg-white/90 dark:bg-card/90 backdrop-blur-sm shadow-sm hover:scale-110 transition-transform"
                                                title={favorites.has(event.id) ? 'Remove from favorites' : 'Add to favorites'}>
                                                <Heart className={`h-4 w-4 ${favorites.has(event.id) ? 'fill-red-500 text-red-500' : 'text-gray-500'}`} />
                                            </button>
                                        )}
                                    </div>
                                </div>

                                <div className="p-5">
                                    <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-1">
                                        {event.title}
                                    </h3>

                                    {reviews[event.id]?.count > 0 && (
                                        <div className="flex items-center gap-1 mb-2">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <Star key={star} className={`h-3 w-3 ${star <= Math.round(reviews[event.id].avg) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                                            ))}
                                            <span className="text-[11px] text-muted-foreground ml-1">({reviews[event.id].count})</span>
                                        </div>
                                    )}

                                    <div className="space-y-1.5 text-sm text-muted-foreground mb-4">
                                        <div className="flex items-center gap-1.5">
                                            <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
                                            <span className="truncate">{event.venue_city || event.venue_name || 'Online'}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Calendar className="h-3.5 w-3.5 flex-shrink-0" />
                                            <span>{event.start_datetime ? new Date(event.start_datetime).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'TBD'}</span>
                                        </div>
                                        {event.registered_count !== undefined && (
                                            <div className="flex items-center gap-1.5">
                                                <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                                                    <div className="h-full rounded-full transition-all"
                                                        style={{
                                                            width: event.max_attendees > 0
                                                                ? `${Math.min((event.registered_count / event.max_attendees) * 100, 100)}%`
                                                                : `${Math.min(event.registered_count * 5, 100)}%`,
                                                            backgroundColor: catColor,
                                                            opacity: 0.6
                                                        }} />
                                                </div>
                                                <span className="text-xs">{event.registered_count}{event.max_attendees > 0 ? `/${event.max_attendees}` : ''}</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex items-center justify-between pt-3 border-t border-border/30">
                                        <span className="text-xs text-muted-foreground">
                                            {event.organizer?.name || 'Organizer'}
                                        </span>
                                        <span className="inline-flex items-center gap-1 text-xs font-medium transition-all group-hover:gap-1.5"
                                            style={{ color: catColor }}>
                                            View Details <ArrowRight className="h-3 w-3" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                            );
                        })}
                    </div>
                    {lastPage > 1 && (
                        <div className="flex items-center justify-center gap-2 mt-10">
                            <button onClick={() => fetchEvents(page - 1)} disabled={page <= 1}
                                className="px-4 py-2 rounded-xl border border-border hover:bg-accent text-sm font-medium transition-all disabled:opacity-30 disabled:cursor-not-allowed">
                                Previous
                            </button>
                            {Array.from({ length: lastPage }, (_, i) => i + 1).map((p) => (
                                <button key={p} onClick={() => fetchEvents(p)}
                                    className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${
                                        p === page
                                            ? 'bg-primary text-primary-foreground shadow-md'
                                            : 'border border-border hover:bg-accent'
                                    }`}>
                                    {p}
                                </button>
                            ))}
                            <button onClick={() => fetchEvents(page + 1)} disabled={page >= lastPage}
                                className="px-4 py-2 rounded-xl border border-border hover:bg-accent text-sm font-medium transition-all disabled:opacity-30 disabled:cursor-not-allowed">
                                Next
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
