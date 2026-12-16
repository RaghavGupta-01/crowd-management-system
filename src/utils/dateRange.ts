function getZonedParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    hour: Number(map.hour === '24' ? '00' : map.hour),
    minute: Number(map.minute),
    second: Number(map.second),
  };
}

function getTimeZoneOffsetMs(date: Date, timeZone: string): number {
  const p = getZonedParts(date, timeZone);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return asUtc - date.getTime();
}

function getZonedTimestampUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  timeZone: string,
): number {
  const approx = new Date(Date.UTC(year, month - 1, day, hour, 0, 0, 0));
  const offset = getTimeZoneOffsetMs(approx, timeZone);
  return approx.getTime() - offset;
}

export function getDayKey(timeZone: string, now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

export function getHourKey(timeZone: string, utcMs: number): number {
  return getZonedParts(new Date(utcMs), timeZone).hour;
}

export function getTodayRange(
  timeZone: string,
  now = new Date(),
): { fromUtc: number; toUtc: number } {
  const p = getZonedParts(now, timeZone);
  return {
    fromUtc: getZonedTimestampUtc(p.year, p.month, p.day, 0, timeZone),
    toUtc: now.getTime(),
  };
}

export function getYesterdayRange(
  timeZone: string,
  now = new Date(),
): { fromUtc: number; toUtc: number } {
  const p = getZonedParts(now, timeZone);
  return {
    fromUtc: getZonedTimestampUtc(p.year, p.month, p.day - 1, 0, timeZone),
    toUtc: now.getTime(),
  };
}

export function getYesterdaySoFarRange(
  timeZone: string,
  now = new Date(),
): { fromUtc: number; toUtc: number } {
  const p = getZonedParts(now, timeZone);
  return {
    fromUtc: getZonedTimestampUtc(p.year, p.month, p.day - 1, 0, timeZone),
    toUtc: getZonedTimestampUtc(p.year, p.month, p.day - 1, p.hour, timeZone),
  };
}
