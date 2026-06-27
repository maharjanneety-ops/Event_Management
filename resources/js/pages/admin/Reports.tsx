import { useState, useEffect } from 'react';
import api from '@/services/api';
import { Users, CalendarDays, TicketCheck, Activity, TrendingUp, Download, BarChart3, LineChart } from 'lucide-react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function Reports() {
    const [summary, setSummary] = useState(null);
    const [registrations, setRegistrations] = useState([]);
    const [eventsByCat, setEventsByCat] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            api.get('/admin/reports/summary'),
            api.get('/admin/reports/registrations-over-time'),
            api.get('/admin/reports/events-by-category'),
        ]).then(([sumRes, regRes, catRes]) => {
            setSummary(sumRes.data.data || {});
            setRegistrations(regRes.data.data || []);
            setEventsByCat(catRes.data.data || []);
        }).catch(() => {}).finally(() => setLoading(false));
    }, []);

    const handleExportCSV = () => {
        const headers = 'Metric,Value\n';
        const rows = [
            `Total Users,${summary?.total_users || 0}`,
            `Total Events,${summary?.total_events || 0}`,
            `Total Registrations,${summary?.total_registrations || 0}`,
            `Active Events,${summary?.active_events || 0}`,
            `Organizers,${summary?.organizers_count || 0}`,
        ].join('\n');
        const csv = headers + rows;
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'report-summary.csv';
        a.click();
        URL.revokeObjectURL(url);
    };

    const registrationsChartData = {
        labels: registrations.map((r) => {
            const d = new Date(r.date + 'T00:00:00');
            return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        }),
        datasets: [
            {
                label: 'Registrations',
                data: registrations.map((r) => r.count),
                fill: true,
                borderColor: '#6366f1',
                backgroundColor: (ctx) => {
                    const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, ctx.chart.height);
                    gradient.addColorStop(0, 'rgba(99, 102, 241, 0.3)');
                    gradient.addColorStop(1, 'rgba(99, 102, 241, 0.01)');
                    return gradient;
                },
                tension: 0.4,
                pointBackgroundColor: '#6366f1',
                pointRadius: 3,
                pointHoverRadius: 6,
                borderWidth: 2,
            },
        ],
    };

    const registrationsOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(0,0,0,0.8)',
                padding: 10,
                titleColor: '#fff',
                bodyColor: '#fff',
                cornerRadius: 8,
            },
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { font: { size: 10 }, maxTicksLimit: 10 },
            },
            y: {
                beginAtZero: true,
                grid: { color: 'rgba(0,0,0,0.05)' },
                ticks: { font: { size: 10 }, stepSize: 1 },
            },
        },
    };

    const categoriesChartData = {
        labels: eventsByCat.map((c) => c.category),
        datasets: [
            {
                label: 'Events',
                data: eventsByCat.map((c) => c.count),
                backgroundColor: [
                    'rgba(99, 102, 241, 0.8)',
                    'rgba(5, 150, 105, 0.8)',
                    'rgba(217, 119, 6, 0.8)',
                    'rgba(124, 58, 237, 0.8)',
                    'rgba(8, 145, 178, 0.8)',
                    'rgba(220, 38, 38, 0.8)',
                    'rgba(219, 39, 119, 0.8)',
                    'rgba(202, 138, 4, 0.8)',
                    'rgba(22, 163, 74, 0.8)',
                    'rgba(225, 29, 72, 0.8)',
                ],
                borderColor: [
                    '#4f46e5', '#059669', '#d97706', '#7c3aed', '#0891b2',
                    '#dc2626', '#db2777', '#ca8a04', '#16a34a', '#e11d48',
                ],
                borderWidth: 1,
                borderRadius: 6,
            },
        ],
    };

    const categoriesOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(0,0,0,0.8)',
                padding: 10,
                cornerRadius: 8,
            },
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { font: { size: 10 } },
            },
            y: {
                beginAtZero: true,
                grid: { color: 'rgba(0,0,0,0.05)' },
                ticks: { font: { size: 10 }, stepSize: 1 },
            },
        },
    };

    if (loading) return (
        <div className="space-y-6 animate-fade-in">
            <div className="h-8 w-48 skeleton mb-6" />
            <div className="grid md:grid-cols-5 gap-4">
                {[1, 2, 3, 4, 5].map((i) => <div key={i} className="h-28 rounded-2xl skeleton" />)}
            </div>
            <div className="grid md:grid-cols-2 gap-6">
                <div className="h-80 rounded-2xl skeleton" />
                <div className="h-80 rounded-2xl skeleton" />
            </div>
        </div>
    );

    return (
        <div className="animate-fade-in space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Reports & Analytics</h1>
                    <p className="text-muted-foreground text-sm mt-1">Platform overview and performance metrics</p>
                </div>
                <button onClick={handleExportCSV}
                    className="btn-secondary text-sm px-4 py-2">
                    <Download className="h-4 w-4" /> Export CSV
                </button>
            </div>

            {/* Stat Cards */}
            <div className="grid md:grid-cols-5 gap-4">
                {[
                    { label: 'Total Users', value: summary?.total_users || 0, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-950/30' },
                    { label: 'Total Events', value: summary?.total_events || 0, icon: CalendarDays, color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-950/30' },
                    { label: 'Registrations', value: summary?.total_registrations || 0, icon: TicketCheck, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-950/30' },
                    { label: 'Active Events', value: summary?.active_events || 0, icon: Activity, color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-950/30' },
                    { label: 'Organizers', value: summary?.organizers_count || 0, icon: TrendingUp, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-950/30' },
                ].map((stat) => (
                    <div key={stat.label} className="p-5 rounded-2xl bg-card border border-border/50 card-hover">
                        <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                            <stat.icon className={`h-5 w-5 ${stat.color}`} />
                        </div>
                        <p className="text-2xl font-bold mb-1">{stat.value}</p>
                        <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className="grid md:grid-cols-2 gap-6">
                {/* Line Chart - Registrations Over Time */}
                <div className="p-6 rounded-2xl bg-card border border-border/50">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                            <LineChart className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Registrations Over Time</h3>
                            <p className="text-xs text-muted-foreground">Last 30 days</p>
                        </div>
                    </div>
                    {registrations.length === 0 ? (
                        <div className="h-64 flex items-center justify-center">
                            <p className="text-sm text-muted-foreground">No registration data available yet.</p>
                        </div>
                    ) : (
                        <div className="h-64">
                            <Line data={registrationsChartData} options={registrationsOptions} />
                        </div>
                    )}
                </div>

                {/* Bar Chart - Events by Category */}
                <div className="p-6 rounded-2xl bg-card border border-border/50">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
                            <BarChart3 className="h-4 w-4 text-purple-600" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Events by Category</h3>
                            <p className="text-xs text-muted-foreground">Distribution across categories</p>
                        </div>
                    </div>
                    {eventsByCat.length === 0 ? (
                        <div className="h-64 flex items-center justify-center">
                            <p className="text-sm text-muted-foreground">No category data available yet.</p>
                        </div>
                    ) : (
                        <div className="h-64">
                            <Bar data={categoriesChartData} options={categoriesOptions} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
