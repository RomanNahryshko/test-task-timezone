import { useMemo } from 'react';
import { fromZonedTime, toZonedTime } from 'date-fns-tz';
import { setHours, setMinutes, startOfDay } from 'date-fns';
import type { Participant, TimeSuggestion } from '../types';
import { analyzeParticipantTime } from '../utils/timeAnalysis';
import { findBestMeetingTimes } from '../utils/meetingOptimizer';
import { useLocalStorage } from './useLocalStorage';
import { getUserTimezone } from '../utils/getUserTimezone';


/**
 * Current date in YYYY-MM-DD format
 */
function getTodayDate(): string {
  const today = new Date();
  return today.toISOString().split('T')[0];
}

export function useMeetingPlanner() {
  // add settings to localStorage
  const [meetingTimezone, setMeetingTimezone] = useLocalStorage<string>(
    'meeting-planner-timezone',
    getUserTimezone()
  );
  
  const [meetingDate, setMeetingDate] = useLocalStorage<string>(
    'meeting-planner-date',
    getTodayDate()
  );
  
  const [meetingTime, setMeetingTime] = useLocalStorage<string>(
    'meeting-planner-time',
    '15:00'
  );
  
  const [participants, setParticipants] = useLocalStorage<Participant[]>(
    'meeting-planner-participants',
    []
  );

  const meetingDateTime = useMemo(() => {
    const [hours, minutes] = meetingTime.split(':').map(Number);
    const date = new Date(meetingDate);
    const localDate = setMinutes(setHours(startOfDay(date), hours), minutes);
    return fromZonedTime(localDate, meetingTimezone);
  }, [meetingDate, meetingTime, meetingTimezone]);

  const participantTimes = useMemo(() => {
    return participants.map((participant) => {
      const analysis = analyzeParticipantTime(meetingDateTime, participant);
      return {
        participant,
        analysis,
      };
    });
  }, [meetingDateTime, participants]);

  const suggestedTimes = useMemo(() => {
    if (participants.length === 0) {
      return [];
    }
    
    const date = new Date(meetingDate);
    const results = findBestMeetingTimes(date, meetingTimezone, participants, 3);
    
    return results;
  }, [meetingDate, meetingTimezone, participants]);

  function addParticipant(name: string, timezone: string) {
    const newParticipant: Participant = {
      id: Date.now().toString(),
      name,
      timezone,
    };
    setParticipants([...participants, newParticipant]);
  }

  function removeParticipant(id: string) {
    setParticipants(participants.filter(p => p.id !== id));
  }

  function setSuggestedTime(suggestion: TimeSuggestion) {
    const zonedTime = toZonedTime(suggestion.time, meetingTimezone);
    const hours = zonedTime.getHours();
    const minutes = zonedTime.getMinutes();
    setMeetingTime(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`);
  }

  return {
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
  };
}