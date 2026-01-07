import type { Participant, TimeAnalysis } from '../../types';
import { formatDateTimeInTimezone } from '../../utils/timezoneUtils';
import { TimePeriod } from '../../types';

interface ParticipantCardProps {
  participant: Participant;
  analysis: TimeAnalysis;
  meetingTime: Date;
  onRemove: () => void;
}


export function ParticipantCard({ 
  participant, 
  analysis, 
  meetingTime,
  onRemove 
}: ParticipantCardProps) {

  const isNight = analysis.period === TimePeriod.Night;
  const textColor = isNight ? 'text-white' : 'text-gray-900';
  const textColorSecondary = isNight ? 'text-gray-200' : 'text-gray-600';
  const timeString = formatDateTimeInTimezone(meetingTime, participant.timezone);

  return (
    <div className={`p-4 rounded-lg border-2 transition-all duration-200 ${analysis.color}`}>
      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className={`font-semibold ${textColor}`}>{participant.name}</h3>
          <p className={`text-sm ${textColorSecondary}`}>{participant.timezone}</p>
        </div>
        <button
          onClick={onRemove}
          className="text-gray-500 hover:text-red-600 text-[18px] transition-colors leading-none"
          aria-label="Remove participant"
        >
          × Remove
        </button>
      </div>
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-lg">{analysis.icon}</span>
          <span className="font-medium">{timeString}</span>
        </div>
        {analysis.warning && (
          <div className="text-sm font-medium text-orange-600 flex items-center gap-1">
            ⚠️ {analysis.warning}
          </div>
        )}
      </div>
    </div>
  );
}

