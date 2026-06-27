import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Sparkles, ArrowRight, CheckCircle2, Star, TrendingUp, Shield, Zap, Globe, MessageCircle } from 'lucide-react';

const stats = [
    { label: 'Active Events', value: '500+', icon: Calendar },
    { label: 'Happy Attendees', value: '10K+', icon: Users },
    { label: 'Organizers', value: '200+', icon: TrendingUp },
    { label: 'Cities', value: '50+', icon: Globe },
];

const features = [
    {
        icon: Sparkles,
        title: 'Discover Events',
        desc: 'Browse hundreds of events tailored to your interests with smart search and filtering.',
        color: 'from-indigo-500 to-purple-600',
    },
    {
        icon: Zap,
        title: 'Instant Registration',
        desc: 'Register for events with one click. Get instant confirmation and reminders.',
        color: 'from-emerald-500 to-teal-600',
    },
    {
        icon: MessageCircle,
        title: 'Connect & Network',
        desc: 'Message organizers and attendees directly. Build meaningful connections.',
        color: 'from-orange-500 to-red-600',
    },
    {
        icon: Shield,
        title: 'Secure & Reliable',
        desc: 'Enterprise-grade security with OTP verification and role-based access control.',
        color: 'from-blue-500 to-cyan-600',
    },
    {
        icon: Star,
        title: 'Featured Events',
        desc: 'Premium events highlighted for maximum visibility and engagement.',
        color: 'from-pink-500 to-rose-600',
    },
    {
        icon: CheckCircle2,
        title: 'Easy Management',
        desc: 'Organizers get powerful tools to create, manage, and track events seamlessly.',
        color: 'from-violet-500 to-purple-600',
    },
];

const testimonials = [
    {
        name: 'Sarah Chen',
        role: 'Event Organizer',
        avatar: 'SC',
        color: 'from-indigo-500 to-purple-600',
        text: '"EventHub has transformed how I manage my conferences. The attendee management and messaging features are incredible."',
    },
    {
        name: 'Marcus Johnson',
        role: 'Regular Attendee',
        avatar: 'MJ',
        color: 'from-emerald-500 to-teal-600',
        text: '"I\'ve discovered so many amazing events. The OTP login makes it super secure and easy to use."',
    },
    {
        name: 'Priya Patel',
        role: 'Workshop Host',
        avatar: 'PP',
        color: 'from-orange-500 to-red-600',
        text: '"The registration system is flawless. Capacity management and attendee tracking save me hours every week."',
    },
];

export default function Home() {
    const [counts, setCounts] = useState({ events: 0, attendees: 0, organizers: 0, cities: 0 });

    useEffect(() => {
        const targets = { events: 500, attendees: 10000, organizers: 200, cities: 50 };
        const duration = 2000;
        const steps = 30;
        const interval = duration / steps;

        let step = 0;
        const timer = setInterval(() => {
            step++;
            setCounts({
                events: Math.min(Math.round((targets.events / steps) * step), targets.events),
                attendees: Math.min(Math.round((targets.attendees / steps) * step), targets.attendees),
                organizers: Math.min(Math.round((targets.organizers / steps) * step), targets.organizers),
                cities: Math.min(Math.round((targets.cities / steps) * step), targets.cities),
            });
            if (step >= steps) clearInterval(timer);
        }, interval);

        return () => clearInterval(timer);
    }, []);

    return (
        <div>
            {/* Hero Section */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-indigo-950/30 dark:via-purple-950/30 dark:to-pink-950/30" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-indigo-400/10 to-purple-400/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-pink-400/10 to-rose-400/10 rounded-full blur-3xl" />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-8 animate-fade-in">
                            <Sparkles className="h-4 w-4" />
                            Your Gateway to Amazing Events
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                            Discover & Join
                            <br />
                            <span className="gradient-text">Amazing Events</span>
                        </h1>

                        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                            Browse conferences, workshops, meetups, and more. Register for events
                            that matter to you and connect with amazing people.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                            <Link to="/register" className="btn-primary text-base px-8 py-3">
                                Get Started Free
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link to="/events" className="btn-secondary text-base px-8 py-3">
                                Browse Events
                            </Link>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                        {[
                            { label: 'Active Events', value: counts.events + '+', icon: Calendar },
                            { label: 'Happy Attendees', value: counts.attendees.toLocaleString() + '+', icon: Users },
                            { label: 'Organizers', value: counts.organizers + '+', icon: TrendingUp },
                            { label: 'Cities', value: counts.cities + '+', icon: Globe },
                        ].map((stat) => (
                            <div key={stat.label}
                                className="relative group p-6 rounded-2xl bg-white/50 dark:bg-white/5 border border-white/20 dark:border-white/10 backdrop-blur-sm hover:bg-white/80 dark:hover:bg-white/10 transition-all duration-300 card-hover">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 flex items-center justify-center">
                                        <stat.icon className="h-5 w-5 text-primary" />
                                    </div>
                                    <p className="text-3xl font-bold">{stat.value}</p>
                                </div>
                                <p className="text-sm text-muted-foreground">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 md:py-28 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-4">
                            Simple Process
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
                        <p className="text-muted-foreground max-w-xl mx-auto">
                            Get started in three simple steps and join the community.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                step: '01',
                                title: 'Create Account',
                                desc: 'Sign up as an attendee or organizer in minutes. Secure OTP verification keeps your account safe.',
                                icon: Users,
                                color: 'from-indigo-500 to-purple-600',
                            },
                            {
                                step: '02',
                                title: 'Discover Events',
                                desc: 'Browse events by category, date, or location. Smart search and filters help you find exactly what you need.',
                                icon: Calendar,
                                color: 'from-emerald-500 to-teal-600',
                            },
                            {
                                step: '03',
                                title: 'Join & Connect',
                                desc: 'Register for events with one click. Message organizers and build meaningful connections.',
                                icon: MessageCircle,
                                color: 'from-orange-500 to-red-600',
                            },
                        ].map((item, i) => (
                            <div key={item.title}
                                className="relative group p-8 rounded-2xl bg-white dark:bg-white/5 border border-border/50 hover:border-primary/20 transition-all duration-300 card-hover"
                                style={{ animationDelay: `${i * 0.1}s` }}>
                                <div className="text-5xl font-bold text-border/50 mb-4">{item.step}</div>
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-lg`}>
                                    <item.icon className="h-6 w-6 text-white" />
                                </div>
                                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                                <p className="text-muted-foreground">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 md:py-28 bg-muted/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-4">
                            Everything You Need
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
                        <p className="text-muted-foreground max-w-xl mx-auto">
                            Built for both organizers and attendees with a focus on simplicity and power.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, i) => (
                            <div key={feature.title}
                                className="relative group p-6 rounded-2xl bg-white dark:bg-white/5 border border-border/50 hover:border-primary/20 transition-all duration-300 card-hover"
                                style={{ animationDelay: `${i * 0.05}s` }}>
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg`}>
                                    <feature.icon className="h-6 w-6 text-white" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                                <p className="text-sm text-muted-foreground">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 md:py-28 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-transparent to-purple-50/50 dark:from-indigo-950/10 dark:to-purple-950/10" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-4">
                            Testimonials
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">What People Say</h2>
                        <p className="text-muted-foreground max-w-xl mx-auto">
                            Hear from our community of organizers and attendees.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {testimonials.map((t, i) => (
                            <div key={t.name}
                                className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-border/50 card-hover"
                                style={{ animationDelay: `${i * 0.1}s` }}>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-sm font-bold text-white`}>
                                        {t.avatar}
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold">{t.name}</p>
                                        <p className="text-xs text-muted-foreground">{t.role}</p>
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed">{t.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-10 md:p-16 text-center">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

                        <div className="relative">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                Ready to Get Started?
                            </h2>
                            <p className="text-indigo-100 max-w-xl mx-auto mb-8">
                                Join thousands of event organizers and attendees. Create your free account today.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/register"
                                    className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-white text-indigo-600 font-semibold text-base hover:bg-indigo-50 transition-all duration-200 shadow-xl hover:shadow-2xl hover:-translate-y-0.5">
                                    Create Free Account
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                                <Link to="/events"
                                    className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-white/10 text-white font-semibold text-base border border-white/20 hover:bg-white/20 transition-all duration-200">
                                    Browse Events
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
