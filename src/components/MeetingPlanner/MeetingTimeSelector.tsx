import { TimezoneSelect } from '../common/TimezoneSelect';
import { DatePicker } from '../common/DatePicker';
import { TimePicker } from '../common/TimePicker';

interface MeetingTimeSelectorProps {
  timezone: string;
  date: string;
  time: string;
  onTimezoneChange: (value: string) => void;
  onDateChange: (value: string) => void;
  onTimeChange: (value: string) => void;
}

export function MeetingTimeSelector({
  timezone,
  date,
  time,
  onTimezoneChange,
  onDateChange,
  onTimeChange,
}: MeetingTimeSelectorProps) {
  return (
    <div className="bg-white dark:bg-[#353935] p-6 rounded-lg border border-gray-200 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Settings:
      </h2>
      <div className="flex flex-wrap gap-4 items-end">
        <div>
          <label htmlFor='meeting-timezone' className="block dark:text-white text-sm font-medium text-gray-700 mb-1">
            Meeting's timezone
          </label>
          <TimezoneSelect id="meeting-timezone" value={timezone} onChange={onTimezoneChange} />
        </div>
        <div>
          <label htmlFor='meeting-date' className="block text-sm dark:text-white font-medium text-gray-700 mb-1">
            Date
          </label>
          <DatePicker id="meeting-date" value={date} onChange={onDateChange} />
        </div>
        <div>
          <label htmlFor='meeting-time' className="block text-sm dark:text-white font-medium text-gray-700 mb-1">
            Time
          </label>
          <TimePicker id="meeting-time" value={time} onChange={onTimeChange} />
        </div>
      </div>
    </div>
  );
}

