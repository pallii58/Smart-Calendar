'use client';

import { useState } from 'react';
import { Event } from '../types';

interface CalendarProps {
  events: Event[];
  onEventClick: (event: Event) => void;
}

const Calendar = ({ events, onEventClick }: CalendarProps) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'monthly' | 'weekly' | 'daily' | 'annual'>('monthly');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const sortedEvents = [...events].sort((a, b) => {
    if (a.priority !== b.priority) {
      return b.priority - a.priority; // higher priority first
    }
    if (a.date !== b.date) {
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    }
    return a.time.localeCompare(b.time);
  });

  const eventsByDate = sortedEvents.reduce((acc, event) => {
    if (!acc[event.date]) acc[event.date] = [];
    acc[event.date].push(event);
    return acc;
  }, {} as Record<string, Event[]>);

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const prevWeek = () => {
    setCurrentDate(new Date(currentDate.getTime() - 7 * 24 * 60 * 60 * 1000));
  };

  const nextWeek = () => {
    setCurrentDate(new Date(currentDate.getTime() + 7 * 24 * 60 * 60 * 1000));
  };

  const prevDay = () => {
    setCurrentDate(new Date(currentDate.getTime() - 24 * 60 * 60 * 1000));
  };

  const nextDay = () => {
    setCurrentDate(new Date(currentDate.getTime() + 24 * 60 * 60 * 1000));
  };

  const prevYear = () => {
    setCurrentDate(new Date(year - 1, month, 1));
  };

  const nextYear = () => {
    setCurrentDate(new Date(year + 1, month, 1));
  };

  const getPriorityColor = (priority: number) => {
    if (priority >= 8) return 'bg-red-500/20 text-red-300 border border-red-500/30';
    if (priority >= 6) return 'bg-orange-500/20 text-orange-300 border border-orange-500/30';
    if (priority >= 4) return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
    return 'bg-green-500/20 text-green-300 border border-green-500/30';
  };

  const renderMonthlyView = () => {
    const days: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    return (
      <div className="grid grid-cols-7 gap-2">
        {['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'].map(day => (
          <div key={day} className="text-center font-medium text-gray-300 py-3 text-sm">
            {day}
          </div>
        ))}
        {days.map((day, index) => {
          const dateStr = day ? `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}` : null;
          const dayEvents = dateStr ? eventsByDate[dateStr] || [] : [];
          return (
            <div
              key={index}
              className="border border-white/10 p-2 min-h-24 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-200 rounded-xl"
            >
              {day && <div className="text-sm font-semibold text-white mb-2">{day}</div>}
              <div className="space-y-1">
                {dayEvents.slice(0, 3).map(event => (
                  <div
                    key={event.id}
                    onClick={() => onEventClick(event)}
                    className={`text-xs p-2 rounded-lg cursor-pointer ${getPriorityColor(event.priority)} hover:scale-105 transition-all duration-200 backdrop-blur-sm`}
                    title={`${event.title} - ${event.time}`}
                  >
                    <div className="font-medium">{event.title}</div>
                    <div className="text-xs opacity-75">{event.time}</div>
                  </div>
                ))}
                {dayEvents.length > 3 && (
                  <div className="text-xs text-gray-400">+{dayEvents.length - 3} più</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderWeeklyView = () => {
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
    const weekDays = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      weekDays.push(day);
    }

    return (
      <div className="grid grid-cols-7 gap-2">
        {weekDays.map((day, index) => {
          const dateStr = day.toISOString().split('T')[0];
          const dayEvents = eventsByDate[dateStr] || [];
          return (
            <div key={index} className="border border-white/10 p-2 min-h-32 bg-white/5 backdrop-blur-sm rounded-xl">
              <div className="text-sm font-semibold text-white mb-2">
                {day.toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric' })}
              </div>
              <div className="space-y-1">
                {dayEvents.map(event => (
                  <div
                    key={event.id}
                    onClick={() => onEventClick(event)}
                    className={`text-xs p-1 rounded cursor-pointer ${getPriorityColor(event.priority)} hover:scale-105 transition-all duration-200`}
                    title={`${event.title} - ${event.time}`}
                  >
                    <div className="font-medium">{event.title}</div>
                    <div className="text-xs opacity-75">{event.time}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderDailyView = () => {
    const dateStr = currentDate.toISOString().split('T')[0];
    const dayEvents = eventsByDate[dateStr] || [];
    const hours = Array.from({ length: 24 }, (_, i) => i);

    return (
      <div className="space-y-2">
        {hours.map(hour => {
          const hourStr = `${String(hour).padStart(2, '0')}:00`;
          const hourEvents = dayEvents.filter(event => event.time.startsWith(hourStr));
          return (
            <div key={hour} className="flex items-start space-x-4 p-2 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm">
              <div className="text-sm font-medium text-gray-300 w-16">{hourStr}</div>
              <div className="flex-1 space-y-1">
                {hourEvents.map(event => (
                  <div
                    key={event.id}
                    onClick={() => onEventClick(event)}
                    className={`text-sm p-2 rounded-lg cursor-pointer ${getPriorityColor(event.priority)} hover:scale-105 transition-all duration-200`}
                  >
                    <div className="font-medium">{event.title}</div>
                    <div className="text-xs opacity-75">{event.time} - {event.notes || 'Nessuna nota'}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderAnnualView = () => {
    const months = Array.from({ length: 12 }, (_, i) => {
      const monthDate = new Date(year, i, 1);
      const monthEvents = events.filter(event => {
        const eventDate = new Date(event.date);
        return eventDate.getFullYear() === year && eventDate.getMonth() === i;
      });
      return { month: i, name: monthDate.toLocaleString('it-IT', { month: 'long' }), events: monthEvents.length };
    });

    return (
      <div className="grid grid-cols-3 gap-4">
        {months.map(({ month, name, events: eventCount }) => (
          <div key={month} className="p-4 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm text-center">
            <div className="text-lg font-semibold text-white mb-2">{name}</div>
            <div className="text-sm text-gray-300">{eventCount} eventi</div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="calendar p-6 bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl max-w-6xl mx-auto border border-white/20">
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={view === 'monthly' ? prevMonth : view === 'weekly' ? prevWeek : view === 'daily' ? prevDay : prevYear}
          className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-200 border border-white/20 text-white"
        >
          ‹
        </button>
        <h2 className="text-2xl font-semibold text-white">
          {view === 'monthly' && currentDate.toLocaleString('it-IT', { month: 'long', year: 'numeric' })}
          {view === 'weekly' && `Settimana di ${currentDate.toLocaleDateString('it-IT', { month: 'long', day: 'numeric' })} ${year}`}
          {view === 'daily' && currentDate.toLocaleDateString('it-IT', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          {view === 'annual' && year}
        </h2>
        <button
          onClick={view === 'monthly' ? nextMonth : view === 'weekly' ? nextWeek : view === 'daily' ? nextDay : nextYear}
          className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-200 border border-white/20 text-white"
        >
          ›
        </button>
      </div>

      <div className="flex justify-center mb-6 space-x-2">
        <button onClick={() => setView('daily')} className={`px-4 py-2 rounded-lg transition-all duration-200 ${view === 'daily' ? 'bg-blue-600 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}>Giornaliera</button>
        <button onClick={() => setView('weekly')} className={`px-4 py-2 rounded-lg transition-all duration-200 ${view === 'weekly' ? 'bg-blue-600 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}>Settimanale</button>
        <button onClick={() => setView('monthly')} className={`px-4 py-2 rounded-lg transition-all duration-200 ${view === 'monthly' ? 'bg-blue-600 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}>Mensile</button>
        <button onClick={() => setView('annual')} className={`px-4 py-2 rounded-lg transition-all duration-200 ${view === 'annual' ? 'bg-blue-600 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}>Annuale</button>
      </div>

      {view === 'monthly' && renderMonthlyView()}
      {view === 'weekly' && renderWeeklyView()}
      {view === 'daily' && renderDailyView()}
      {view === 'annual' && renderAnnualView()}
    </div>
  );
};

export default Calendar;