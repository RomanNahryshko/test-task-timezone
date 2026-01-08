import { useState, useRef, useEffect } from 'react';
import type { Timezone } from '../../types';
import { POPULAR_TIMEZONES } from '../../constants/timezones';
import Flag from 'react-world-flags';

interface TimezoneSelectProps {
  value: string;
  onChange: (value: string) => void;
  timezones?: Timezone[];
  id?: string;
}

export function TimezoneSelect({ 
  value, 
  onChange, 
  timezones = POPULAR_TIMEZONES,
  id
}: TimezoneSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedTimezone = timezones.find(tz => tz.value === value) || timezones[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (timezone: Timezone) => {
    onChange(timezone.value);
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className="relative w-full" id={id}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3 py-2 text-left bg-white border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-gray-100 flex items-center justify-between"
      >
        <span className="flex items-center gap-2">
          <Flag className='h-[14px]' code={selectedTimezone.flag} />
          <span className='text-black'>{selectedTimezone.label} ({selectedTimezone.offset})</span>
        </span>
        <svg
          className={`w-5 h-5 text-black transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {timezones.map((tz) => (
            <button
              key={tz.value}
              type="button"
              onClick={() => handleSelect(tz)}
              className={`w-full px-3 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-600 flex items-center gap-2 transition-colors ${
                tz.value === value ? 'bg-blue-50 dark:bg-blue-900' : ''
              }`}
            >
              <Flag className='h-[14px] w-[20px]' code={tz.flag} />
              <span className="text-gray-900 dark:text-gray-100">
                {tz.label}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}