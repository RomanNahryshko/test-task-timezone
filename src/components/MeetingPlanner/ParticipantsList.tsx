import { useState } from 'react';
import type { Participant, TimeAnalysis } from '../../types';
import { ParticipantCard } from './ParticipantCard';
import { AddParticipantModal } from './AddParticipantModal';

interface ParticipantsListProps {
  participants: Participant[];
  participantTimes: Array<{
    participant: Participant;
    analysis: TimeAnalysis;
  }>;
  meetingTime: Date;
  meetingTimezone: string;
  onAdd: (name: string, timezone: string) => void;
  onRemove: (id: string) => void;
}

export function ParticipantsList({
  participants,
  participantTimes,
  meetingTime,
  onAdd,
  onRemove,
}: ParticipantsListProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-white dark:bg-[#353935] p-6 rounded-lg border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg dark:text-white font-semibold text-gray-900">Participants:</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
        >
          <span>+</span>
          <span>Add participant</span>
        </button>
      </div>
      {participants.length === 0 ? (
        <p className="text-gray-500 text-center py-8">
          Add participants for schedule your meeting
        </p>
      ) : (
        <div className="space-y-4">
          {participantTimes.map(({ participant, analysis }) => (
            <ParticipantCard
              key={participant.id}
              participant={participant}
              analysis={analysis}
              meetingTime={meetingTime}
              onRemove={() => onRemove(participant.id)}
            />
          ))}
        </div>
      )}
      <AddParticipantModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={onAdd}
      />
    </div>
  );
}

