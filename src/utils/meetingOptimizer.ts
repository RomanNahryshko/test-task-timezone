import { setHours, setMinutes, startOfDay } from 'date-fns';
import { fromZonedTime, toZonedTime } from 'date-fns-tz';
import type { Participant, TimeSuggestion } from '../types';
import { Rating, TimePeriod } from '../types';
import { analyzeTime } from './timezoneUtils';

interface TimeSlotScore {
  time: Date;
  perfectCount: number;
  acceptableCount: number;
  notSuitableCount: number;
  participantTimes: Array<{
    participant: Participant;
    localTime: Date;
    suitable: boolean;
    analysis: ReturnType<typeof analyzeTime>;
  }>;
  totalScore: number;
}

/**
 * pick top 3 variants for meetins
 * 
 * - Perfect: 09:00-18:00 (Morning + Afternoon)
 * - Acceptable: 06:00-09:00 или 18:00-22:00 (EarlyMorning + Evening)
 * - Not suitable: 22:00-06:00 (Night)
 */
export function findBestMeetingTimes(
  date: Date,
  meetingTimezone: string,
  participants: Participant[],
  count: number = 3
): TimeSuggestion[] {
  if (participants.length === 0) {
    return [];
  }

  const slots: TimeSlotScore[] = [];
  const startOfDayDate = startOfDay(date);
  
  // Generate all slots for 24 fours with 30 min steps
  for (let hour = 0; hour < 24; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const localTimeInMeetingTz = setMinutes(setHours(startOfDayDate, hour), minute);
      // convert to UTC
      const meetingTimeUtc = fromZonedTime(localTimeInMeetingTz, meetingTimezone);
      
      //analize times
      const participantTimes = participants.map((participant) => {
        const localTime = toZonedTime(meetingTimeUtc, participant.timezone);
        const analysis = analyzeTime(meetingTimeUtc, participant.timezone);
        
        return {
          participant,
          localTime,
          suitable: analysis.suitable,
          analysis,
        };
      });
      
      // calculate categories
      let perfectCount = 0;
      let acceptableCount = 0;
      let notSuitableCount = 0;
      
      participantTimes.forEach(pt => {
        const period = pt.analysis.period;
        
        // Perfect: Morning (09:00-12:00) + Afternoon (12:00-18:00)
        if (period === TimePeriod.Morning || period === TimePeriod.Afternoon) {
          perfectCount++;
        } 
        // Acceptable: EarlyMorning (06:00-09:00) + Evening (18:00-22:00)
        else if (period === TimePeriod.EarlyMorning || period === TimePeriod.Evening) {
          acceptableCount++;
        } 
        // Not suitable: Night (22:00-06:00)
        else if (period === TimePeriod.Night) {
          notSuitableCount++;
        }
      });
      
      // Calculate total score:
      // Perfect = 100 баллов, Acceptable = 60, Not suitable = 0
      const totalScore = (perfectCount * 100) + (acceptableCount * 60) + (notSuitableCount * 0);
      
      slots.push({
        time: meetingTimeUtc,
        perfectCount,
        acceptableCount,
        notSuitableCount,
        participantTimes,
        totalScore,
      });
    }
  }

  slots.sort((a, b) => {
    // Priotiry 1: perfect 
    if (b.perfectCount !== a.perfectCount) {
      return b.perfectCount - a.perfectCount;
    }
    
    // Priority 2: not suitable 
    if (a.notSuitableCount !== b.notSuitableCount) {
      return a.notSuitableCount - b.notSuitableCount;
    }
    
    // Priority 3: acceptable 
    if (b.acceptableCount !== a.acceptableCount) {
      return b.acceptableCount - a.acceptableCount;
    }
    
    // Priority 4: common score
    return b.totalScore - a.totalScore;
  });
  
  const topSlots = slots.slice(0, count);
  
  return topSlots.map(slot => {
    const totalParticipants = participants.length;
    let rating: Rating;
    
    if (slot.notSuitableCount === 0 && slot.perfectCount === totalParticipants) {
      rating = Rating.Excellent; // all perfect
    } else if (slot.notSuitableCount === 0 && slot.perfectCount >= totalParticipants * 0.5) {
      rating = Rating.Good; // min 50% в perfect, остальные acceptable
    } else if (slot.notSuitableCount === 0) {
      rating = Rating.Acceptable; // all in acceptable и
    } else if (slot.notSuitableCount <= totalParticipants * 0.3) {
      rating = Rating.Acceptable; // up to 30% not suitable
    } else {
      rating = Rating.Poor; // Больше 30% в not suitable
    }
    
    return {
      time: slot.time,
      rating,
      participantTimes: slot.participantTimes,
      score: slot.totalScore,
    };
  });
}