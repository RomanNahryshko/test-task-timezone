import { TimezoneSelect } from '../common/TimezoneSelect';
import { DatePicker } from '../common/DatePicker';
import { TimePicker } from '../common/TimePicker';

interface SourceTimePickerProps {
  timezone: string;
  date: string;
  time: string;
  onTimezoneChange: (value: string) => void;
  onDateChange: (value: string) => void;
  onTimeChange: (value: string) => void;
}

export function SourceTimePicker({
  timezone,
  date,
  time,
  onTimezoneChange,
  onDateChange,
  onTimeChange,
}: SourceTimePickerProps) {
  return (
    <div className="bg-white  dark:bg-[#353935] p-6 rounded-lg border border-gray-200 shadow-sm">
      <h2 className="text-lg dark:text-[#fff] font-semibold text-gray-900 mb-4">
        Pick time:
      </h2>
      <div className="flex flex-wrap gap-4 items-end">
        <div>
          <label htmlFor='source-timezone' className="block  dark:text-[#fff] text-sm font-medium text-gray-700 mb-1">
            Timezone
          </label>
          <TimezoneSelect id="source-timezone" value={timezone} onChange={onTimezoneChange} />
        </div>
        <div>
          <label htmlFor='source-date' className="block text-sm dark:text-[#fff] font-medium text-gray-700 mb-1">
            Date
          </label>
          <DatePicker id="source-date" value={date} onChange={onDateChange} />
        </div>
        <div>
          <label htmlFor='source-time' className="block dark:text-[#fff] text-sm font-medium text-gray-700 mb-1">
            Time
          </label>
          <TimePicker id="source-time" value={time} onChange={onTimeChange} />
        </div>
      </div>
    </div>
  );
}

