interface TimePickerProps {
  value: string;
  onChange: (value: string) => void;
  id: string
}

export function TimePicker({ value, onChange, id }: TimePickerProps) {
  return (
    <input
      id={id}
      type="time"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="px-3 cursor-pointer text-black py-2 dark:bg-[#fff] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
  );
}

