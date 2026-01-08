import { useState } from 'react';
import { POPULAR_TIMEZONES } from '../../constants/timezones';
import Flag from 'react-world-flags';

interface AddTimezoneButtonProps {
  onAdd: (timezone: string) => void;
  excludedTimezones: string[];
}

export function AddTimezoneButton({ onAdd, excludedTimezones }: AddTimezoneButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const availableTimezones = POPULAR_TIMEZONES.filter(
    (tz) => !excludedTimezones.includes(tz.value)
  );

  if (availableTimezones.length === 0) {
    return null;
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
      >
        <span>+</span>
        <span>Add timezone</span>
      </button>
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-20 max-h-60 overflow-y-auto min-w-[250px]">
            {availableTimezones.map((tz) => (
              <button
                key={tz.value}
                onClick={() => {
                  onAdd(tz.value);
                  setIsOpen(false);
                }}
                className="w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors flex items-center gap-2"
              >
                <Flag code={tz.flag } className='w-[20px] h-[14px]' />
                <span>{tz.label}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

