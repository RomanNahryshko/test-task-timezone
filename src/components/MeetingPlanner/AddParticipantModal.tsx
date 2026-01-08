import { useState } from 'react';
import { TimezoneSelect } from '../common/TimezoneSelect';
import { POPULAR_TIMEZONES } from '../../constants/timezones';

interface AddParticipantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (name: string, timezone: string) => void;
}

export function AddParticipantModal({ isOpen, onClose, onAdd }: AddParticipantModalProps) {
  const [name, setName] = useState('');
  const [timezone, setTimezone] = useState(POPULAR_TIMEZONES[0].value);

  if (!isOpen) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim()) {
      onAdd(name.trim(), timezone);
      setName('');
      setTimezone(POPULAR_TIMEZONES[0].value);
      onClose();
    }
  }

  function handleBackdropClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) {
      onClose();
    }
  }

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={handleBackdropClick}
    >
      <div 
        className="bg-white rounded-lg p-6 max-w-md w-full mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Add participant
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor='modal-name' className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              id="modal-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="John Doe"
              required
              autoFocus
            />
          </div>
          <div>
            <label htmlFor='modal-timezone' className="block text-sm font-medium text-gray-700 mb-1">
              Timezone
            </label>
            <TimezoneSelect id="modal-timezone" value={timezone} onChange={setTimezone} />
          </div>
          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

