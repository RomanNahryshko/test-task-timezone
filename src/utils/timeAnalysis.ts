import type { Participant, TimeAnalysis } from '../types';
import { TimePeriod } from '../types';
import { analyzeTime } from './timezoneUtils';


export function analyzeParticipantTime(
  meetingTimeUtc: Date,
  participant: Participant
): TimeAnalysis {
  return analyzeTime(meetingTimeUtc, participant.timezone);
}

export function calculateTimeScore(analysis: TimeAnalysis): number {
  switch (analysis.period) {
    case TimePeriod.Morning:
    case TimePeriod.Afternoon:
      return 100; // Perfect: 
    case TimePeriod.EarlyMorning:
    case TimePeriod.Evening:
      return 60; // Acceptable:
    case TimePeriod.Night:
      return 0; // Not suitable
    default:
      return 0;
  }
}