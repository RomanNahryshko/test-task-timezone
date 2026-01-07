import { ThemeToggle } from "../common/ThemeToggle";

export function Header() {
  return (
    <header className="bg-white dark:bg-[#353935] shadow-sm border-b border-gray-200">
      <div className="max-w-7xl flex justify-between mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <h1 className="text-2xl dark:text-white  font-bold text-gray-900 flex items-center gap-2">
          🌍 World Time Converter
        </h1>

        <ThemeToggle />
      </div>
    </header>
  );
}

