export interface Timezone {
  value: string;
  label: string; 
  offset: string; 
  flag: string; 
}


export const Tab = {
  Converter: 'converter',
  Planner: 'planner',
} as const;

export type Tab = typeof Tab[keyof typeof Tab];

export interface Participant {
  id: string;
  name: string;
  timezone: string;
  localTime?: Date;
}

export const TimePeriod = {
  EarlyMorning: 'early-morning',
  Morning: 'morning',
  Afternoon: 'afternoon',
  Evening: 'evening',
  Night: 'night',
} as const;

export type TimePeriod = typeof TimePeriod[keyof typeof TimePeriod];



export interface TimeAnalysis {
  hour: number;
  period: TimePeriod;
  icon: string;
  label: string;
  suitable: boolean;
  warning?: string;
  color: string;
}

export const Rating = {
  Excellent: 'excellent',
  Good: 'good',
  Acceptable: 'acceptable',
  Poor: 'poor',
} as const;

export type Rating = typeof Rating[keyof typeof Rating];

export interface TimeSuggestion {
  time: Date;
  score: number; 
  rating: Rating;
  participantTimes: Array<{
    participant: Participant;
    localTime: Date;
    suitable: boolean;
    analysis: TimeAnalysis;
  }>;
}

