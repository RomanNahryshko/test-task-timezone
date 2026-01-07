import type { Timezone } from '../../types';
import { POPULAR_TIMEZONES } from '../../constants/timezones';

interface TimezoneSelectProps {
  value: string;
  onChange: (value: string) => void;
  timezones?: Timezone[];
  autoDetect?: boolean;
}

export function TimezoneSelect({ 
  value, 
  onChange, 
  timezones = POPULAR_TIMEZONES,
}: TimezoneSelectProps) {


  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="px-3 py-2 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
    >
      {timezones.map((tz) => (
        <option key={tz.value} value={tz.value}>
          {tz.flag} {tz.label} ({tz.offset})
        </option>
      ))}
    </select>
  );
}