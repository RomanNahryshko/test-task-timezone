import { useState, useMemo } from 'react';
import { fromZonedTime } from 'date-fns-tz';
import { setHours, setMinutes, startOfDay } from 'date-fns';
import { POPULAR_TIMEZONES } from '../constants/timezones';
import { convertToTimezone, formatDateTimeInTimezone, getTimeDifference, analyzeTime } from '../utils/timezoneUtils';
import { getUserTimezone } from '../utils/getUserTimezone';



export function useTimezoneConverter() {
  // Autopick user timezone
  const [sourceTimezone, setSourceTimezone] = useState<string>(() => getUserTimezone());
  
  const [sourceDate, setSourceDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [sourceTime, setSourceTime] = useState<string>('14:30');
  
  function getDefaultAdditionalTimezones(excludeTimezone: string): string[] {
    const excluded = new Set([excludeTimezone]);
    const available = POPULAR_TIMEZONES.filter(tz => !excluded.has(tz.value));
    
    const byRegion: Record<string, string[]> = {};
    available.forEach(tz => {
      const region = tz.value.split('/')[0];
      if (!byRegion[region]) {
        byRegion[region] = [];
      }
      byRegion[region].push(tz.value);
    });
    
    const selected: string[] = [];
    const regions = Object.keys(byRegion);
    
    for (const region of regions) {
      if (selected.length >= 4) break;
      if (byRegion[region].length > 0) {
        selected.push(byRegion[region][0]);
        byRegion[region].shift();
      }
    }
    
    const remaining = Object.values(byRegion).flat();
    for (const tz of remaining) {
      if (selected.length >= 4) break;
      if (!selected.includes(tz)) {
        selected.push(tz);
      }
    }
    
    return selected;
  }
  
  const [additionalTimezones, setAdditionalTimezones] = useState<string[]>(() => {
    return getDefaultAdditionalTimezones(sourceTimezone);
  });

  const sourceDateTime = useMemo(() => {
    const [hours, minutes] = sourceTime.split(':').map(Number);
    const date = new Date(sourceDate);
    const localDate = setMinutes(setHours(startOfDay(date), hours), minutes);
    return fromZonedTime(localDate, sourceTimezone);
  }, [sourceDate, sourceTime, sourceTimezone]);

  const timezoneCards = useMemo(() => {
    const otherTimezones = additionalTimezones.filter(tz => tz !== sourceTimezone);
    const allTimezones = [sourceTimezone, ...otherTimezones];
    
    return allTimezones.map((tz) => {
      const convertedTime = convertToTimezone(sourceDateTime, tz);
      const analysis = analyzeTime(sourceDateTime, tz);
      const timeString = formatDateTimeInTimezone(sourceDateTime, tz);
      const diff = getTimeDifference(sourceDateTime, sourceTimezone, tz);
      
      const timezone = POPULAR_TIMEZONES.find(t => t.value === tz);
      
      return {
        timezone: tz,
        label: timezone?.label || tz,
        flag: timezone?.flag || '🌍',
        time: convertedTime,
        timeString,
        analysis,
        diff,
        isBase: tz === sourceTimezone,
      };
    });
  }, [sourceDateTime, sourceTimezone, additionalTimezones]);

  function handleSetSourceTimezone(timezone: string) {
    setSourceTimezone(timezone);
  }

  function addTimezone(timezone: string) {
    if (!additionalTimezones.includes(timezone) && timezone !== sourceTimezone) {
        setAdditionalTimezones([...additionalTimezones, timezone]);
    }
  }

  function removeTimezone(timezone: string) {
    if (timezone !== sourceTimezone) {
      setAdditionalTimezones(additionalTimezones.filter(tz => tz !== timezone));
    }
  }

  return {
    sourceTimezone,
    setSourceTimezone: handleSetSourceTimezone,
    sourceDate,
    setSourceDate,
    sourceTime,
    setSourceTime,
    timezoneCards,
    addTimezone,
    removeTimezone,
  };
}