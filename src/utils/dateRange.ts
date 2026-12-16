const MS_PER_DAY = 86_400_000;

function getTimeZoneOffsetMs(date: Date, timeZone: string): number {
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
  const hour = map.hour === '24' ? '00' : map.hour;
  const asUtc = Date.UTC(
    Number(map.year),
    Number(map.month) - 1,
    Number(map.day),
    Number(hour),
    Number(map.minute),
    Number(map.second),
  );

  return asUtc - date.getTime();
}

function getStartOfDayUtc(date: Date, timeZone: string): number {
  const offset = getTimeZoneOffsetMs(date, timeZone);
  const localMidnight = new Date(date.getTime() + offset);
  localMidnight.setUTCHours(0, 0, 0, 0);
  return localMidnight.getTime() - offset;
}

export function getDayKey(timeZone: string, now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

export function getTodayRange(
  timeZone: string,
  now = new Date(),
): { fromUtc: number; toUtc: number } {
  return {
    fromUtc: getStartOfDayUtc(now, timeZone),
    toUtc: now.getTime(),
  };
}

export function getYesterdaySoFarRange(
  timeZone: string,
  now = new Date(),
): { fromUtc: number; toUtc: number } {
  const yesterdayNow = new Date(now.getTime() - MS_PER_DAY);
  return {
    fromUtc: getStartOfDayUtc(yesterdayNow, timeZone),
    toUtc: yesterdayNow.getTime(),
  };
}
