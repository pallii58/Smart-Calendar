'use client';

import { useState } from 'react';
import { Event } from '../types';

interface EventModalProps {
  event: Event | null;
  onClose: () => void;
  onUpdate: (updatedEvent: Event) => void;
  onDelete: (id: string) => void;
}

const EventModal = ({ event, onClose, onUpdate, onDelete }: EventModalProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedEvent, setEditedEvent] = useState<Event | null>(event);

  if (!event || !editedEvent) return null;

  const handleSave = () => {
    if (editedEvent) {
      onUpdate(editedEvent);
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    onDelete(event.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 max-w-md w-full mx-4 shadow-2xl border border-white/20">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-white">
            {isEditing ? 'Modifica Evento' : 'Dettagli Evento'}
          </h3>
          <button onClick={onClose} className="text-gray-300 hover:text-white transition-colors">
            ✕
          </button>
        </div>

        {isEditing ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Titolo</label>
              <input
                type="text"
                value={editedEvent.title}
                onChange={(e) => setEditedEvent({ ...editedEvent, title: e.target.value })}
                className="w-full p-2 border border-white/20 rounded-lg bg-white/5 backdrop-blur-sm text-white placeholder-gray-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Data</label>
              <input
                type="date"
                value={editedEvent.date}
                onChange={(e) => setEditedEvent({ ...editedEvent, date: e.target.value })}
                className="w-full p-2 border border-white/20 rounded-lg bg-white/5 backdrop-blur-sm text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Ora</label>
              <input
                type="time"
                value={editedEvent.time}
                onChange={(e) => setEditedEvent({ ...editedEvent, time: e.target.value })}
                className="w-full p-2 border border-white/20 rounded-lg bg-white/5 backdrop-blur-sm text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Priorità: {editedEvent.priority}/10</label>
              <input
                type="range"
                min="1"
                max="10"
                value={editedEvent.priority}
                onChange={(e) => setEditedEvent({ ...editedEvent, priority: Number(e.target.value) })}
                className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Note</label>
              <textarea
                value={editedEvent.notes}
                onChange={(e) => setEditedEvent({ ...editedEvent, notes: e.target.value })}
                className="w-full p-2 border border-white/20 rounded-lg bg-white/5 backdrop-blur-sm text-white placeholder-gray-400"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Link</label>
              <input
                type="url"
                value={editedEvent.links}
                onChange={(e) => setEditedEvent({ ...editedEvent, links: e.target.value })}
                className="w-full p-2 border border-white/20 rounded-lg bg-white/5 backdrop-blur-sm text-white placeholder-gray-400"
              />
            </div>
            <div className="flex space-x-2">
              <button onClick={handleSave} className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200">
                Salva
              </button>
              <button onClick={() => setIsEditing(false)} className="flex-1 bg-white/10 backdrop-blur-sm text-white py-2 rounded-lg hover:bg-white/20 transition-all duration-200 border border-white/20">
                Annulla
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div>
              <span className="font-medium text-gray-300">Titolo:</span> <span className="text-white">{event.title}</span>
            </div>
            <div>
              <span className="font-medium text-gray-300">Data:</span> <span className="text-white">{new Date(event.date).toLocaleDateString('it-IT')}</span>
            </div>
            <div>
              <span className="font-medium text-gray-300">Ora:</span> <span className="text-white">{event.time}</span>
            </div>
            <div>
              <span className="font-medium text-gray-300">Priorità:</span> <span className="text-white">{event.priority}/10</span>
            </div>
            {event.notes && (
              <div>
                <span className="font-medium text-gray-300">Note:</span> <span className="text-white ml-1">{event.notes}</span>
              </div>
            )}
            {event.links && (
              <div>
                <span className="font-medium text-gray-300">Link:</span>
                <a href={event.links} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 ml-1 underline">
                  {event.links}
                </a>
              </div>
            )}
            <div className="flex space-x-2 pt-4">
              <button onClick={() => setIsEditing(true)} className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200">
                Modifica
              </button>
              <button onClick={handleDelete} className="flex-1 bg-red-600/80 backdrop-blur-sm text-white py-2 rounded-lg hover:bg-red-600 transition-all duration-200 border border-red-500/30">
                Elimina
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventModal;