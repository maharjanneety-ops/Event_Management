import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '@/services/api';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, MapPin } from 'lucide-react';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function CalendarView() {
    const [events, setEvents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    useEffect(() => {
        api.get('/events/all').then((res) => {
            setEvents(res.data.data || []);
        }).catch(() => {}).finally(() => setLoading(false));
    }, []);

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    const today = new Date();
    const isToday = (day: number) =>
        today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;

    const getEventsForDay = (day: number) => {
        return events.filter((e) => {
            if (!e.start_datetime) return false;
            const d = new Date(e.start_datetime);
            return d.getDate() === day && d.getMonth() === month && d.getFullYear() === year;
        });
    };

    const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
    const goToday = () => {
        setCurrentDate(new Date());
        setSelectedDate(null);
    };

    const selectedEvents = selectedDate ? getEventsForDay(selectedDate.getDate()) : [];

    const calendarDays = [];
    for (let i = firstDay - 1; i >= 0; i--) {
        calendarDays.push({ day: prevMonthDays - i, otherMonth: true });
    }
    for (let i = 1; i <= daysInMonth; i++) {
        calendarDays.push({ day: i, otherMonth: false });
    }
    while (calendarDays.length % 7 !== 0) {
        const nextDay = calendarDays.length - daysInMonth - firstDay + 1;
        calendarDays.push({ day: nextDay, otherMonth: true });
    }

    if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;

    return (
        <div className="animate-fade-in space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="page-title">Event Calendar</h1>
                    <p className="text-muted-foreground text-sm mt-1">{events.length} events this month</p>
                </div>
                <button onClick={goToday} className="btn-secondary text-sm px-4 py-2">
                    <CalendarIcon className="h-4 w-4" /> Today
                </button>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Calendar Grid */}
                <div className="lg:col-span-2 card p-5">
                    {/* Month Navigation */}
                    <div className="flex items-center justify-between mb-5">
                        <button onClick={prevMonth} className="p-2 rounded-xl hover:bg-accent transition-colors">
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <h2 className="text-lg font-semibold">{MONTHS[month]} {year}</h2>
                        <button onClick={nextMonth} className="p-2 rounded-xl hover:bg-accent transition-colors">
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Weekday Headers */}
                    <div className="grid grid-cols-7 mb-2">
                        {WEEKDAYS.map((day) => (
                            <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
                                {day}
                            </div>
                        ))}
                    </div>

                    {/* Calendar Grid */}
                    <div className="grid grid-cols-7">
                        {calendarDays.map((cell, i) => {
                            const dayEvents = !cell.otherMonth ? getEventsForDay(cell.day) : [];
                            const isSelected = selectedDate &&
                                selectedDate.getDate() === cell.day &&
                                selectedDate.getMonth() === month &&
                                selectedDate.getFullYear() === year;

                            return (
                                <button key={i}
                                    onClick={() => {
                                        if (!cell.otherMonth) {
                                            setSelectedDate(new Date(year, month, cell.day));
                                        }
                                    }}
                                    className={`relative min-h-[60px] p-1.5 border border-border/30 text-xs transition-all
                                        ${cell.otherMonth ? 'text-muted-foreground/30' : 'hover:bg-accent/50 cursor-pointer'}
                                        ${isToday(cell.day) ? 'bg-primary/5' : ''}
                                        ${isSelected ? 'bg-primary/10 ring-1 ring-primary/30' : ''}
                                    `}>
                                    <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs
                                        ${isToday(cell.day) ? 'bg-primary text-primary-foreground font-bold' : ''}
                                    `}>
                                        {cell.day}
                                    </span>
                                    {dayEvents.length > 0 && (
                                        <div className="flex gap-0.5 justify-center mt-1">
                                            {dayEvents.slice(0, 3).map((_, idx) => (
                                                <div key={idx} className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                                            ))}
                                            {dayEvents.length > 3 && (
                                                <span className="text-[8px] text-muted-foreground">+{dayEvents.length - 3}</span>
                                            )}
                                        </div>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Selected Day Events */}
                <div className="card p-5">
                    <h3 className="font-semibold mb-4">
                        {selectedDate
                            ? `${MONTHS[selectedDate.getMonth()]} ${selectedDate.getDate()}, ${selectedDate.getFullYear()}`
                            : 'Select a date'}
                    </h3>

                    {!selectedDate && (
                        <p className="text-sm text-muted-foreground">Click on a date to see events.</p>
                    )}

                    {selectedDate && selectedEvents.length === 0 && (
                        <div className="text-center py-8">
                            <CalendarIcon className="h-10 w-10 mx-auto mb-3 text-muted-foreground/50" />
                            <p className="text-sm text-muted-foreground">No events on this day.</p>
                        </div>
                    )}

                    {selectedEvents.length > 0 && (
                        <div className="space-y-3">
                            {selectedEvents.map((event: any) => (
                                <Link key={event.id} to={`/events/${event.id}`}
                                    className="block p-3 rounded-xl border border-border/50 hover:bg-accent/50 transition-all card-hover">
                                    <p className="text-sm font-semibold line-clamp-1">{event.title}</p>
                                    <div className="flex items-center gap-1.5 mt-1.5 text-xs text-muted-foreground">
                                        <MapPin className="h-3 w-3" />
                                        {event.venue_city || event.venue_name || 'Online'}
                                    </div>
                                    {event.price > 0 && (
                                        <p className="text-xs font-semibold text-primary mt-1">
                                            ${event.price}
                                        </p>
                                    )}
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
