import { formatInTimeZone, fromZonedTime, toZonedTime } from 'date-fns-tz';
import { differenceInHours, differenceInMinutes } from 'date-fns';
import type { TimeAnalysis, TimePeriod } from '../types';
import { TimePeriod as TimePeriodConst } from '../types';

export function convertToTimezone(date: Date, timezone: string): Date {
  return toZonedTime(date, timezone);
}

export function formatTimezoneOffset(date: Date, timezone: string): string {
  const zonedDate = toZonedTime(date, timezone);
  const utcDate = fromZonedTime(zonedDate, timezone);
  const offsetMinutes = (zonedDate.getTime() - utcDate.getTime()) / (1000 * 60);
  const hours = Math.floor(Math.abs(offsetMinutes) / 60);
  const minutes = Math.abs(offsetMinutes) % 60;
  const sign = offsetMinutes >= 0 ? '+' : '-';
  return `UTC${sign}${hours.toString().padStart(2, '0')}${minutes > 0 ? `:${minutes.toString().padStart(2, '0')}` : ''}`;
}

export function formatTimeInTimezone(date: Date, timezone: string): string {
  return formatInTimeZone(date, timezone, 'HH:mm');
}

export function formatDateInTimezone(date: Date, timezone: string): string {
  return formatInTimeZone(date, timezone, 'EEEE, MMMM d, yyyy');
}

export function formatDateTimeInTimezone(date: Date, timezone: string): string {
  return formatInTimeZone(date, timezone, 'EEEE, HH:mm');
}

export function getTimeDifference(baseDate: Date, baseTimezone: string, targetTimezone: string): string {
  const baseZoned = toZonedTime(baseDate, baseTimezone);
  const targetZoned = toZonedTime(baseDate, targetTimezone);
  const diffHours = differenceInHours(targetZoned, baseZoned);
  const diffMinutes = differenceInMinutes(targetZoned, baseZoned) % 60;
  
  if (diffHours === 0 && diffMinutes === 0) {
    return 'Same time';
  }
  
  const sign = diffHours >= 0 ? '+' : '';
  if (diffMinutes === 0) {
    return `${sign}${diffHours} ${Math.abs(diffHours) === 1 ? 'hour' : 'hours'}`;
  }
  return `${sign}${diffHours}h ${Math.abs(diffMinutes)}m`;
}

export function analyzeTime(date: Date, timezone: string): TimeAnalysis {
  const zonedDate = toZonedTime(date, timezone);
  const hour = zonedDate.getHours();
  
  let period: TimePeriod;
  let icon: string;
  let label: string;
  let suitable: boolean;
  let warning: string | undefined;
  let color: string;
  
  if (hour >= 6 && hour < 9) {
    period = TimePeriodConst.EarlyMorning;
    icon = '🌅';
    label = 'Early morning';
    suitable = false;
    warning = 'Very early morning!';
    color = 'bg-orange-100 border-orange-300';
  } else if (hour >= 9 && hour < 12) {
    period = TimePeriodConst.Morning;
    icon = '☀️';
    label = 'Morning';
    suitable = true;
    color = 'bg-yellow-50 border-yellow-200';
  } else if (hour >= 12 && hour < 18) {
    period = TimePeriodConst.Afternoon;
    icon = '☀️';
    label = 'Working hours';
    suitable = true;
    color = 'bg-green-50 border-green-200';
  } else if (hour >= 18 && hour < 22) {
    period = TimePeriodConst.Evening;
    icon = '🏠';
    label = 'Evening time';
    suitable = false;
    warning = 'Evening hours';
    color = 'bg-blue-50 border-blue-200';
  } else {
    period = TimePeriodConst.Night;
    icon = '🌙';
    label = 'Night';
    suitable = false;
    warning = 'Night time!';
    color = 'bg-indigo-900 border-indigo-700 text-white';
  }
  
  return {
    hour,
    period,
    icon,
    label,
    suitable,
    warning,
    color,
  };
}

export function isWorkingHours(date: Date, timezone: string): boolean {
  const analysis = analyzeTime(date, timezone);
  return analysis.period === TimePeriodConst.Morning || analysis.period === TimePeriodConst.Afternoon;
}

