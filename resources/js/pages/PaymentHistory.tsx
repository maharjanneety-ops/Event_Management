import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '@/services/api';
import { DollarSign, Calendar, CheckCircle, XCircle, Clock, ExternalLink } from 'lucide-react';

export default function PaymentHistory() {
    const [payments, setPayments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/payments/history').then((res) => {
            setPayments(res.data.data || []);
        }).catch(() => {}).finally(() => setLoading(false));
    }, []);

    const statusBadge = (status: string) => {
        const styles: Record<string, string> = {
            completed: 'badge-green',
            pending: 'badge-yellow',
            failed: 'badge-red',
            refunded: 'badge-blue',
        };
        return styles[status] || 'bg-gray-100 text-gray-700';
    };

    if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;

    return (
        <div className="animate-fade-in space-y-6">
            <div>
                <h1 className="page-title">Payment History</h1>
                <p className="text-muted-foreground text-sm mt-1">
                    {payments.length} total payment{payments.length !== 1 ? 's' : ''}
                </p>
            </div>

            {payments.length === 0 ? (
                <div className="card p-10">
                    <div className="empty-state">
                        <DollarSign className="empty-state-icon" />
                        <h3 className="empty-state-title">No payments yet</h3>
                        <p className="empty-state-text">When you register for paid events, your payments will appear here.</p>
                        <Link to="/events" className="text-primary hover:underline text-sm font-medium">Browse Events</Link>
                    </div>
                </div>
            ) : (
                <div className="space-y-3">
                    {payments.map((payment: any) => (
                        <div key={payment.id} className="card p-4 sm:p-5">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1 min-w-0">
                                    <Link to={`/events/${payment.event_id}`} className="font-semibold hover:text-primary transition-colors">
                                        {payment.event?.title || 'Event'}
                                    </Link>
                                    <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
                                        <span className="flex items-center gap-1">
                                            <DollarSign className="h-3.5 w-3.5" />
                                            ${parseFloat(payment.amount).toFixed(2)} {payment.currency?.toUpperCase()}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Calendar className="h-3.5 w-3.5" />
                                            {new Date(payment.created_at).toLocaleDateString()}
                                        </span>
                                        {payment.paid_at && (
                                            <span className="flex items-center gap-1">
                                                <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                                                Paid {new Date(payment.paid_at).toLocaleDateString()}
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${statusBadge(payment.status)}`}>
                                        {payment.status}
                                    </span>
                                    <span className="text-lg font-bold">${parseFloat(payment.amount).toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
