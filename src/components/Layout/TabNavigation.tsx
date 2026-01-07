import { Tab } from '../../types';

interface TabNavigationProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  return (
    <div className="border-b  dark:bg-[#353935] border-gray-200 bg-white">
      <div className="max-w-7xl  mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex space-x-8" aria-label="Tabs">
          <button
            onClick={() => onTabChange(Tab.Converter)}
            className={`py-4 dark:text-[#fff] px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === Tab.Converter
                ? 'border-blue-500 dark:border-[#fff] text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:hover:text-white'
            }`}
          >
           Time converter
          </button>
          <button
            onClick={() => onTabChange(Tab.Planner)}
            className={`py-4 dark:text-[#fff] px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === Tab.Planner
                ? 'border-blue-500 dark:border-[#fff] text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:hover:text-white'
            }`}
          >
            Task Planer
          </button>
        </nav>
      </div>
    </div>
  );
}

