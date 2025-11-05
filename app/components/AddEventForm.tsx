'use client';

import { useState } from 'react';
import { Event } from '../types';

interface AddEventFormProps {
  onAddEvent: (event: Omit<Event, 'id' | 'user_id'>) => void;
}

const AddEventForm = ({ onAddEvent }: AddEventFormProps) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [priority, setPriority] = useState(5);
  const [notes, setNotes] = useState('');
  const [links, setLinks] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
      if (title && date && time) {
        const eventData: Omit<Event, 'id' | 'user_id'> = { title, date, time, priority, notes, links };
        onAddEvent(eventData);
        setTitle('');
        setDate('');
        setTime('');
        setPriority(5);
        setNotes('');
        setLinks('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 border border-white/20 rounded-3xl mb-6 bg-white/10 backdrop-blur-lg shadow-2xl max-w-2xl mx-auto">
      <h3 className="text-xl font-semibold mb-4 text-white">Aggiungi Nuovo Evento</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Titolo</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 border border-white/20 rounded-lg bg-white/5 backdrop-blur-sm text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Data</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full p-3 border border-white/20 rounded-lg bg-white/5 backdrop-blur-sm text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Ora</label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full p-3 border border-white/20 rounded-lg bg-white/5 backdrop-blur-sm text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Priorità: {priority}/10</label>
          <input
            type="range"
            min="1"
            max="10"
            value={priority}
            onChange={(e) => setPriority(Number(e.target.value))}
            className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
        </div>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-300 mb-1">Note</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full p-3 border border-white/20 rounded-lg bg-white/5 backdrop-blur-sm text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={3}
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-300 mb-1">Link</label>
        <input
          type="url"
          value={links}
          onChange={(e) => setLinks(e.target.value)}
          className="w-full p-3 border border-white/20 rounded-lg bg-white/5 backdrop-blur-sm text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="https://..."
        />
      </div>
      <button
        type="submit"
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-lg"
      >
        Aggiungi Evento
      </button>
    </form>
  );
};

export default AddEventForm;