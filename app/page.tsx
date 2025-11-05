'use client';

import { useState, useEffect } from 'react';
import Calendar from './components/Calendar';
import AddEventForm from './components/AddEventForm';
import EventModal from './components/EventModal';
import { Event } from './types';

export default function Home() {
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('events');
    if (stored) {
      setEvents(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('events', JSON.stringify(events));
  }, [events]);

  const addEvent = (eventData: Omit<Event, 'id'>) => {
    const newEvent: Event = { ...eventData, id: Date.now().toString() };
    setEvents(prev => [...prev, newEvent]);
  };

  const updateEvent = (updatedEvent: Event) => {
    setEvents(prev => prev.map(event => event.id === updatedEvent.id ? updatedEvent : event));
    setSelectedEvent(updatedEvent);
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(event => event.id !== id));
  };

  const handleEventClick = (event: Event) => {
    setSelectedEvent(event);
  };

  const closeModal = () => {
    setSelectedEvent(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black p-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-white">Calendario Smart</h1>
        <AddEventForm onAddEvent={addEvent} />
        <Calendar events={events} onEventClick={handleEventClick} />
        {selectedEvent && (
          <EventModal
            event={selectedEvent}
            onClose={closeModal}
            onUpdate={updateEvent}
            onDelete={deleteEvent}
          />
        )}
      </div>
    </div>
  );
}
