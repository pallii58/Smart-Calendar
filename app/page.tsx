'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import Auth from './components/Auth';
import Calendar from './components/Calendar';
import AddEventForm from './components/AddEventForm';
import EventModal from './components/EventModal';
import { Event } from './types';

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      setLoading(false);
    };

    getSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      loadEvents();
    }
  }, [user]);

  const loadEvents = async () => {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .eq('user_id', user.id)
      .order('date', { ascending: true });

    if (error) {
      console.error('Error loading events:', error);
    } else {
      setEvents(data || []);
    }
  };

  const addEvent = async (eventData: Omit<Event, 'id' | 'user_id'>) => {
    const newEvent = { ...eventData, user_id: user.id };
    const { data, error } = await supabase
      .from('events')
      .insert([newEvent])
      .select();

    if (error) {
      alert('Errore nell\'aggiungere l\'evento: ' + error.message);
    } else {
      setEvents(prev => [...prev, ...data]);
    }
  };

  const updateEvent = async (updatedEvent: Event) => {
    const { error } = await supabase
      .from('events')
      .update(updatedEvent)
      .eq('id', updatedEvent.id);

    if (error) {
      alert('Errore nell\'aggiornare l\'evento: ' + error.message);
    } else {
      setEvents(prev => prev.map(event => event.id === updatedEvent.id ? updatedEvent : event));
      setSelectedEvent(updatedEvent);
    }
  };

  const deleteEvent = async (id: string) => {
    const { error } = await supabase
      .from('events')
      .delete()
      .eq('id', id);

    if (error) {
      alert('Errore nell\'eliminare l\'evento: ' + error.message);
    } else {
      setEvents(prev => prev.filter(event => event.id !== id));
    }
  };

  const handleEventClick = (event: Event) => {
    setSelectedEvent(event);
  };

  const closeModal = () => {
    setSelectedEvent(null);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black flex items-center justify-center">
        <div className="text-white text-xl">Caricamento...</div>
      </div>
    );
  }

  if (!user) {
    return <Auth onAuth={setUser} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-white">Calendario Smart</h1>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            Logout
          </button>
        </div>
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
