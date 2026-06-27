import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import api from '@/services/api';
import { Calendar, MapPin, Clock, Users, DollarSign, User, Send, MessageCircle, Heart, Star, ShoppingCart, ListPlus } from 'lucide-react';

export default function EventDetails() {
    const { id } = useParams();
    const { user, isUser } = useAuth();
    const navigate = useNavigate();
    const [event, setEvent] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [registering, setRegistering] = useState(false);
    const [registered, setRegistered] = useState(false);
    const [message, setMessage] = useState('');
    const [favorited, setFavorited] = useState(false);
    const [reviews, setReviews] = useState<any[]>([]);
    const [avgRating, setAvgRating] = useState(0);
    const [totalReviews, setTotalReviews] = useState(0);
    const [ratingDist, setRatingDist] = useState({ 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 });
    const [showReviewForm, setShowReviewForm] = useState(false);
    const [reviewRating, setReviewRating] = useState(5);
    const [reviewText, setReviewText] = useState('');
    const [submittingReview, setSubmittingReview] = useState(false);
    const [onWaitlist, setOnWaitlist] = useState(false);
    const [waitlistPosition, setWaitlistPosition] = useState<number | null>(null);
    const [waitlistStatus, setWaitlistStatus] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [eventRes, reviewsRes] = await Promise.all([
                    api.get(`/events/${id}`),
                    api.get(`/events/${id}/reviews`),
                ]);
                setEvent(eventRes.data.data);

                const d = reviewsRes.data.data;
                setReviews(d.reviews || []);
                setAvgRating(d.average_rating || 0);
                setTotalReviews(d.total_reviews || 0);
                setRatingDist(d.distribution || { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 });

                if (user) {
                    const [favRes, waitRes, regRes] = await Promise.all([
                        api.get(`/events/${id}/favorite/status`),
                        api.get(`/events/${id}/waitlist/status`),
                        api.get('/my-registrations'),
                    ]);
                    setFavorited(favRes.data.data.favorited);
                    setOnWaitlist(waitRes.data.data.on_waitlist);
                    setWaitlistPosition(waitRes.data.data.position);
                    setWaitlistStatus(waitRes.data.data.status);

                    const myRegs = regRes.data.data || [];
                    const isRegistered = myRegs.some((r: any) => r.event_id === parseInt(id as string) && r.status === 'confirmed');
                    setRegistered(isRegistered);
                }
            } catch {
                navigate('/events');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id, navigate, user]);

    const handleRegister = async () => {
        if (!user) { navigate('/login'); return; }
        setRegistering(true);
        setMessage('');
        try {
            if (event.price > 0) {
                const res = await api.post('/checkout', { event_id: id });
                if (res.data.data?.checkout_url) {
                    window.location.href = res.data.data.checkout_url;
                    return;
                }
            } else {
                await api.post('/events/register', { event_id: id });
                setRegistered(true);
                setMessage('Successfully registered for this event!');
            }
        } catch (err: any) {
            setMessage(err.response?.data?.message || err.response?.data?.errors?.event?.[0] || 'Registration failed.');
        } finally {
            setRegistering(false);
        }
    };

    const handleCancel = async () => {
        if (!confirm('Cancel your registration?')) return;
        setRegistering(true);
        try {
            await api.post('/events/cancel', { event_id: id });
            setRegistered(false);
            setMessage('Registration cancelled.');
        } catch (err) {
            setMessage('Failed to cancel registration.');
        } finally {
            setRegistering(false);
        }
    };

    const handleFavorite = async () => {
        try {
            const res = await api.post(`/events/${id}/favorite`);
            setFavorited(res.data.data.favorited);
        } catch {}
    };

    const handleWaitlist = async () => {
        try {
            if (onWaitlist) {
                await api.post(`/events/${id}/waitlist/leave`);
                setOnWaitlist(false);
                setWaitlistPosition(null);
                setMessage('Removed from waitlist.');
            } else {
                const res = await api.post(`/events/${id}/waitlist/join`);
                setOnWaitlist(true);
                setWaitlistPosition(res.data.data.position);
                setMessage('Added to waitlist!');
            }
        } catch (err: any) {
            setMessage(err.response?.data?.message || 'Waitlist action failed.');
        }
    };

    const submitReview = async () => {
        if (!user) { navigate('/login'); return; }
        setSubmittingReview(true);
        try {
            await api.post('/reviews', { event_id: id, rating: reviewRating, review: reviewText });
            const res = await api.get(`/events/${id}/reviews`);
            const d = res.data.data;
            setReviews(d.reviews || []);
            setAvgRating(d.average_rating || 0);
            setTotalReviews(d.total_reviews || 0);
            setRatingDist(d.distribution || { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 });
            setShowReviewForm(false);
            setReviewText('');
            setMessage('Review submitted!');
        } catch (err: any) {
            setMessage(err.response?.data?.message || 'Failed to submit review.');
        } finally {
            setSubmittingReview(false);
        }
    };

    const handleMessage = () => {
        if (!user) { navigate('/login'); return; }
        navigate(`/messages?eventId=${id}&organizerId=${event.organizer_id}`);
    };

    if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;
    if (!event) return null;

    const isFull = event.max_attendees > 0 && event.registered_count >= event.max_attendees;

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="card-container overflow-hidden">
                {event.cover_image ? (
                    <div className="h-64 md:h-80 overflow-hidden relative">
                        <img src={event.cover_image} alt={event.title} className="w-full h-full object-cover" />
                        <button onClick={handleFavorite}
                            className="absolute top-4 right-4 p-2.5 rounded-xl bg-white/90 dark:bg-card/90 backdrop-blur-sm shadow-lg hover:scale-110 transition-transform"
                            title={favorited ? 'Remove from favorites' : 'Add to favorites'}>
                            <Heart className={`h-5 w-5 ${favorited ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                        </button>
                    </div>
                ) : (
                    <div className="h-48 bg-gradient-to-r from-primary/10 to-primary/5 flex items-center justify-center relative">
                        <Calendar className="h-16 w-16 text-primary/30" />
                        <button onClick={handleFavorite}
                            className="absolute top-4 right-4 p-2.5 rounded-xl bg-white/90 dark:bg-card/90 backdrop-blur-sm shadow-lg hover:scale-110 transition-transform"
                            title={favorited ? 'Remove from favorites' : 'Add to favorites'}>
                            <Heart className={`h-5 w-5 ${favorited ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                        </button>
                    </div>
                )}

                <div className="p-6 md:p-8">
                    {message && (
                        <div className={`px-4 py-2.5 rounded-lg mb-4 text-sm flex items-center gap-2 ${
                            message.includes('Successfully') || message.includes('submitted') || message.includes('waitlist') || message.includes('cancelled')
                                ? 'bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400'
                                : 'bg-red-50 dark:bg-red-950/20 text-red-600'
                        }`}>
                            {message}
                        </div>
                    )}

                    <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                        <div>
                            {event.category && (
                                <span className="text-xs font-medium text-primary mb-1 block">{event.category.name}</span>
                            )}
                            <h1 className="text-3xl font-bold">{event.title}</h1>
                            <p className="text-muted-foreground mt-1">
                                By {event.organizer?.name || 'Organizer'}
                            </p>
                            {/* Rating Summary */}
                            {totalReviews > 0 && (
                                <div className="flex items-center gap-2 mt-2">
                                    <div className="flex items-center">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <Star key={star} className={`h-4 w-4 ${star <= Math.round(avgRating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                                        ))}
                                    </div>
                                    <span className="text-sm font-medium">{avgRating}</span>
                                    <span className="text-xs text-muted-foreground">({totalReviews} review{totalReviews !== 1 ? 's' : ''})</span>
                                </div>
                            )}
                        </div>
                        <div className="flex items-center gap-2">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                event.status === 'published' ? 'bg-green-100 text-green-700' :
                                event.status === 'draft' ? 'bg-yellow-100 text-yellow-700' :
                                event.status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                            }`}>{event.status}</span>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-sm">
                                <Calendar className="h-5 w-5 text-primary" />
                                <div>
                                    <p className="font-medium">Start</p>
                                    <p className="text-muted-foreground">{new Date(event.start_datetime).toLocaleString()}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <Clock className="h-5 w-5 text-primary" />
                                <div>
                                    <p className="font-medium">End</p>
                                    <p className="text-muted-foreground">{new Date(event.end_datetime).toLocaleString()}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <MapPin className="h-5 w-5 text-primary" />
                                <div>
                                    <p className="font-medium">{event.venue_name}</p>
                                    <p className="text-muted-foreground">{event.venue_address}{event.venue_city ? `, ${event.venue_city}` : ''}{event.venue_country ? `, ${event.venue_country}` : ''}</p>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-sm">
                                <Users className="h-5 w-5 text-primary" />
                                <div>
                                    <p className="font-medium">Capacity</p>
                                    <p className="text-muted-foreground">{event.registered_count} / {event.max_attendees || 'Unlimited'} registered</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <DollarSign className="h-5 w-5 text-primary" />
                                <div>
                                    <p className="font-medium">Price</p>
                                    <p className="text-muted-foreground">{event.price > 0 ? `$${event.price}` : 'Free'}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <User className="h-5 w-5 text-primary" />
                                <div>
                                    <p className="font-medium">Organizer</p>
                                    <p className="text-muted-foreground">{event.organizer?.name}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mb-8">
                        <h2 className="text-lg font-semibold mb-2">About this event</h2>
                        <p className="text-muted-foreground whitespace-pre-wrap">{event.description}</p>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-3">
                        {event.status === 'published' && user?.role === 'user' && (
                            <>
                                {!registered ? (
                                    <button onClick={handleRegister} disabled={registering || isFull}
                                        className="btn-primary">
                                        {event.price > 0 ? <ShoppingCart className="h-4 w-4" /> : <Send className="h-4 w-4" />}
                                        {registering ? 'Processing...' : isFull ? 'Full' : event.price > 0 ? `Buy Ticket - $${event.price}` : 'Register Now'}
                                    </button>
                                ) : (
                                    <button onClick={handleCancel} disabled={registering}
                                        className="btn-secondary border-red-300 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30">
                                        Cancel Registration
                                    </button>
                                )}
                                {isFull && !registered && (
                                    <button onClick={handleWaitlist}
                                        className="btn-secondary">
                                        <ListPlus className="h-4 w-4" />
                                        {onWaitlist ? `Leave Waitlist (#${waitlistPosition})` : 'Join Waitlist'}
                                    </button>
                                )}
                            </>
                        )}
                        <button onClick={handleMessage}
                            className="btn-secondary">
                            <MessageCircle className="h-4 w-4" />
                            Message Organizer
                        </button>
                    </div>
                </div>
            </div>

            {/* Reviews Section */}
            <div className="mt-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold">Reviews & Ratings</h2>
                    {user && isUser && (
                        <button onClick={() => setShowReviewForm(!showReviewForm)}
                            className="btn-secondary text-sm px-4 py-2">
                            {showReviewForm ? 'Cancel' : 'Write a Review'}
                        </button>
                    )}
                </div>

                {/* Rating Summary */}
                {totalReviews > 0 && (
                    <div className="card p-5 mb-6">
                        <div className="flex flex-col sm:flex-row items-center gap-6">
                            <div className="text-center">
                                <div className="text-4xl font-bold">{avgRating}</div>
                                <div className="flex items-center justify-center mt-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star key={star} className={`h-4 w-4 ${star <= Math.round(avgRating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                                    ))}
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">{totalReviews} reviews</p>
                            </div>
                            <div className="flex-1 w-full space-y-1.5">
                                {[5, 4, 3, 2, 1].map((star) => (
                                    <div key={star} className="flex items-center gap-2 text-xs">
                                        <span className="w-8 text-right text-muted-foreground">{star} ★</span>
                                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                                            <div className="h-full bg-yellow-400 rounded-full"
                                                style={{ width: `${totalReviews > 0 ? (ratingDist[star as keyof typeof ratingDist] / totalReviews) * 100 : 0}%` }} />
                                        </div>
                                        <span className="w-8 text-muted-foreground">{ratingDist[star as keyof typeof ratingDist]}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Review Form */}
                {showReviewForm && (
                    <div className="card p-5 mb-6 animate-fade-in">
                        <h3 className="font-semibold mb-4">Write Your Review</h3>
                        <div className="flex items-center gap-1 mb-4">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button key={star} onClick={() => setReviewRating(star)}
                                    className="p-1 hover:scale-110 transition-transform">
                                    <Star className={`h-6 w-6 ${star <= reviewRating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                                </button>
                            ))}
                            <span className="ml-2 text-sm text-muted-foreground">{reviewRating}/5</span>
                        </div>
                        <textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)}
                            placeholder="Share your experience (optional)..."
                            className="w-full px-4 py-3 rounded-xl border input-ring text-sm bg-background min-h-[100px]" />
                        <div className="flex justify-end mt-3">
                            <button onClick={submitReview} disabled={submittingReview}
                                className="btn-primary text-sm px-5 py-2">
                                {submittingReview ? 'Submitting...' : 'Submit Review'}
                            </button>
                        </div>
                    </div>
                )}

                {/* Reviews List */}
                {reviews.length === 0 && !showReviewForm ? (
                    <div className="text-center py-10">
                        <Star className="h-10 w-10 mx-auto mb-3 text-muted-foreground/50" />
                        <p className="text-sm text-muted-foreground">No reviews yet. Be the first to review!</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {reviews.map((review: any) => (
                            <div key={review.id} className="card p-4">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white">
                                            {review.user?.name?.charAt(0) || 'U'}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">{review.user?.name || 'Anonymous'}</p>
                                            <div className="flex items-center gap-1">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <Star key={star} className={`h-3 w-3 ${star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <span className="text-xs text-muted-foreground">{new Date(review.created_at).toLocaleDateString()}</span>
                                </div>
                                {review.review && (
                                    <p className="text-sm text-muted-foreground mt-3">{review.review}</p>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
