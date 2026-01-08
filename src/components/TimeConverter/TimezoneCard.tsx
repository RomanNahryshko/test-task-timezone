import Flag from 'react-world-flags';
import type { TimeAnalysis } from '../../types';
import { TimePeriod } from '../../types';

interface TimezoneCardProps {
  label: string;
  flag: string;
  timeString: string;
  analysis: TimeAnalysis;
  diff: string;
  isBase: boolean;
  onRemove?: () => void;
}

export function TimezoneCard({
  label,
  flag,
  timeString,
  analysis,
  diff,
  isBase,
  onRemove,
}: TimezoneCardProps) {
  const isNight = analysis.period === TimePeriod.Night;
  const textColor = isNight ? 'text-white' : 'text-gray-900';
  const textColorSecondary = isNight ? 'text-gray-200' : 'text-gray-600';
  const textColorTertiary = isNight ? 'text-gray-300' : 'text-gray-500';
  const warningColor = isNight ? 'text-orange-300' : 'text-orange-600';
  const baseTimeColor = isNight ? 'text-blue-300' : 'text-blue-600';
  const removeButtonColor = isNight ? 'text-gray-300 hover:text-red-300' : 'text-gray-500 hover:text-red-600';

  return (
    <div
      className={`p-4 rounded-lg border-2 transition-colors duration-500 ease-in-out ${analysis.color} ${
        isBase ? 'ring-2 ring-blue-400 transition-all duration-300' : ''
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <Flag code={ flag } className={'h-14px w-[20px]'} />
          <span className="text-xl">{flag}</span>
          <h3 className={`font-semibold ${textColor}`}>{label}</h3>
        </div>
        {!isBase && onRemove && (
          <button
            onClick={onRemove}
            className={`${removeButtonColor} transition-colors text-xl leading-none`}
            aria-label="Remove timezone"
          >
            ×
          </button>
        )}
      </div>
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-lg">{analysis.icon}</span>
          <span className={`font-medium ${textColor}`}>{timeString}</span>
        </div>
        <div className={`text-sm ${textColorSecondary}`}>
          {analysis.label}
        </div>
        {analysis.warning && (
          <div className={`text-sm font-medium ${warningColor} flex items-center gap-1`}>
            ⚠️ {analysis.warning}
          </div>
        )}
        {!isBase && (
          <div className={`text-xs ${textColorTertiary} mt-2`}>
            📊 {diff}
          </div>
        )}
        {isBase && (
          <div className={`text-xs ${baseTimeColor} font-medium mt-2`}>
            Your time
          </div>
        )}
      </div>
    </div>
  );
}

