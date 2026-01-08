interface DatePickerProps {
  value: string;
  onChange: (value: string) => void;
  id: string
}

export function DatePicker({ value, onChange, id }: DatePickerProps) {
  return (
    <input
      id={id}
      type="date"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="px-3 cursor-pointer text-black dark:bg-[#fff] py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
  );
}

