import { POPULAR_TIMEZONES } from "../constants/timezones";


export function getUserTimezone(): string {
  try {
    const userTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    
    const exists = POPULAR_TIMEZONES.find(tz => tz.value === userTz);
    
    if (exists) {
      return userTz;
    } else {
      return POPULAR_TIMEZONES[0].value;
    }
  } catch {
    return POPULAR_TIMEZONES[0].value;
  }
}