import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '@/services/api';
import { Heart, Calendar, MapPin, ArrowRight, Star } from 'lucide-react';

export default function MyFavorites() {
    const [favorites, setFavorites] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/my-favorites').then((res) => {
            setFavorites(res.data.data || []);
        }).catch(() => {}).finally(() => setLoading(false));
    }, []);

    const removeFavorite = async (eventId: number) => {
        try {
            await api.post(`/events/${eventId}/favorite`);
            setFavorites(favorites.filter((f) => f.id !== eventId));
        } catch {}
    };

    if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;

    return (
        <div className="animate-fade-in space-y-6">
            <div>
                <h1 className="page-title">My Favorites</h1>
                <p className="text-muted-foreground text-sm mt-1">
                    {favorites.length} saved event{favorites.length !== 1 ? 's' : ''}
                </p>
            </div>

            {favorites.length === 0 ? (
                <div className="card p-10">
                    <div className="empty-state">
                        <Heart className="empty-state-icon" />
                        <h3 className="empty-state-title">No favorites yet</h3>
                        <p className="empty-state-text">Browse events and save ones you're interested in.</p>
                        <Link to="/events" className="text-primary hover:underline text-sm font-medium">Browse Events</Link>
                    </div>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {favorites.map((event: any, i) => {
                        const catColor = event.category?.color || '#6366f1';
                        const catSlug = event.category?.slug || '';
                        const catGradients: Record<string, string> = {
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
                        const catGradient = catGradients[catSlug] || 'from-primary/5 via-primary/10 to-primary/5';
                        return (
                        <div key={event.id}
                            className="bg-card rounded-2xl border border-border/50 overflow-hidden hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 card-hover group animate-fade-in-up"
                            style={{ animationDelay: `${i * 0.05}s` }}>
                            <Link to={`/events/${event.id}`}>
                                <div className="h-40 relative overflow-hidden">
                                    {event.cover_image ? (
                                        <img src={event.cover_image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    ) : (
                                        <div className={`w-full h-full bg-gradient-to-br ${catGradient} flex items-center justify-center`}>
                                            <Calendar className="h-10 w-10" style={{ color: `${catColor}40` }} />
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                                        {event.category && (
                                            <span className="px-2.5 py-1 rounded-full bg-white/90 dark:bg-card/90 backdrop-blur-sm text-xs font-medium shadow-sm"
                                                style={{ borderLeft: `3px solid ${catColor}` }}>
                                                {event.category.name}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </Link>
                            <div className="p-4">
                                <div className="flex items-start justify-between gap-2">
                                    <Link to={`/events/${event.id}`}
                                        className="font-semibold text-sm hover:text-primary transition-colors line-clamp-1 flex-1">
                                        {event.title}
                                    </Link>
                                    <button onClick={() => removeFavorite(event.id)}
                                        className="text-red-400 hover:text-red-500 p-1.5 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-all flex-shrink-0"
                                        title="Remove from favorites">
                                        <Heart className="h-4 w-4 fill-current" />
                                    </button>
                                </div>
                                <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                                    <MapPin className="h-3 w-3" /> {event.venue_city || event.venue_name || 'Online'}
                                </div>
                                <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                                    <Calendar className="h-3 w-3" />
                                    {event.start_datetime
                                        ? new Date(event.start_datetime).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                                        : 'TBD'}
                                </div>
                                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/30">
                                    <span className="text-xs font-semibold" style={{ color: event.price > 0 ? '#059669' : '#6366f1' }}>
                                        {event.price > 0 ? `$${event.price}` : 'Free'}
                                    </span>
                                    <Link to={`/events/${event.id}`}
                                        className="text-xs font-medium flex items-center gap-1 group-hover:gap-1.5 transition-all"
                                        style={{ color: catColor }}>
                                        View <ArrowRight className="h-3 w-3" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
