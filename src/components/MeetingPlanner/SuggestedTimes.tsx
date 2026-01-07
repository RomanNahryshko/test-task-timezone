import type { TimeSuggestion } from '../../types';
import { Rating, TimePeriod } from '../../types';
import { formatDateTimeInTimezone } from '../../utils/timezoneUtils';

interface SuggestedTimesProps {
  suggestions: TimeSuggestion[];
  meetingTimezone: string;
  onSelect: (suggestion: TimeSuggestion) => void;
}

export function SuggestedTimes({ suggestions, meetingTimezone, onSelect }: SuggestedTimesProps) {

  
  if (suggestions.length === 0) {
    return null;
  }

  function getRatingColor(rating: TimeSuggestion['rating']): string {
    switch (rating) {
      case Rating.Excellent:
        return 'bg-green-100 border-green-300';
      case Rating.Good:
        return 'bg-blue-100 border-blue-300';
      case Rating.Acceptable:
        return 'bg-yellow-100 border-yellow-300';
      case Rating.Poor:
        return 'bg-red-100 border-red-300';
      default:
        return 'bg-gray-100 border-gray-300';
    }
  }

  return (
    <div className="bg-white dark:bg-[#353935] p-6 rounded-lg border border-gray-200 shadow-sm">
      <h2 className="text-lg dark:text-white font-semibold text-gray-900 mb-4">
        Suggested Meeting Times:
      </h2>
      <div className="space-y-4">
        {suggestions.map((suggestion, index) => {
          const perfectCount = suggestion.participantTimes.filter(
            pt => pt.analysis.period === TimePeriod.Morning || pt.analysis.period === TimePeriod.Afternoon
          ).length;
          
          const acceptableCount = suggestion.participantTimes.filter(
            pt => pt.analysis.period === TimePeriod.EarlyMorning || pt.analysis.period === TimePeriod.Evening
          ).length;
          
          const notSuitableCount = suggestion.participantTimes.filter(
            pt => pt.analysis.period === TimePeriod.Night
          ).length;
          
          const totalParticipants = suggestion.participantTimes.length;

          // Формируем строку Score
          const scoreParts: string[] = [];
          if (perfectCount > 0) {
            scoreParts.push(`${perfectCount}/${totalParticipants} perfect`);
          }
          if (acceptableCount > 0) {
            scoreParts.push(`${acceptableCount}/${totalParticipants} acceptable`);
          }
          if (notSuitableCount > 0) {
            scoreParts.push(`${notSuitableCount}/${totalParticipants} not suitable`);
          }
          const scoreText = scoreParts.length > 0 ? scoreParts.join(', ') : '0/0';

          return (
            <div
              key={index}
              className={`p-4 rounded-lg border-2 transition-all duration-200 cursor-pointer hover:shadow-md ${getRatingColor(suggestion.rating)}`}
              onClick={() => onSelect(suggestion)}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {formatDateTimeInTimezone(suggestion.time, meetingTimezone)} ({meetingTimezone})
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Score: {scoreText}
                  </p>
                </div>
                <button
                  className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(suggestion);
                  }}
                >
                  Use
                </button>
              </div>
              <div className="mt-3 space-y-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {suggestion.participantTimes.map((pt) => {
                    const hours = pt.localTime.getHours();
                    const minutes = pt.localTime.getMinutes();
                    const dayOfWeek = pt.localTime.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
                    const timeStr = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
                    const formatted = `${dayOfWeek}, ${timeStr}`;
                    
                    return (
                      <div key={pt.participant.id} className="flex items-center gap-2">
                        <span>{pt.analysis.icon}</span>
                        <span className="font-medium">{pt.participant.name}:</span>
                        <span>{formatted}</span>
                        {pt.analysis.warning && (
                          <span className="text-orange-600" title={pt.analysis.warning}>⚠️</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}