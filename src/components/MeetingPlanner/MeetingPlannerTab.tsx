import { useMeetingPlanner } from '../../hooks/useMeetingPlanner';
import { MeetingTimeSelector } from './MeetingTimeSelector';
import { ParticipantsList } from './ParticipantsList';
import { SuggestedTimes } from './SuggestedTimes';

export function MeetingPlannerTab() {
  const {
    meetingTimezone,
    setMeetingTimezone,
    meetingDate,
    setMeetingDate,
    meetingTime,
    setMeetingTime,
    meetingDateTime,
    participants,
    participantTimes,
    suggestedTimes,
    addParticipant,
    removeParticipant,
    setSuggestedTime,
  } = useMeetingPlanner();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <MeetingTimeSelector
        timezone={meetingTimezone}
        date={meetingDate}
        time={meetingTime}
        onTimezoneChange={setMeetingTimezone}
        onDateChange={setMeetingDate}
        onTimeChange={setMeetingTime}
      />

      <ParticipantsList
        participants={participants}
        participantTimes={participantTimes}
        meetingTime={meetingDateTime}
        meetingTimezone={meetingTimezone}
        onAdd={addParticipant}
        onRemove={removeParticipant}
      />

      {suggestedTimes && suggestedTimes.length > 0 && (
        <SuggestedTimes
          suggestions={suggestedTimes}
          meetingTimezone={meetingTimezone}
          onSelect={setSuggestedTime}
        />
      )}
    </div>
  );
}

