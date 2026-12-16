export const formatNumber = (n?: number | null): string =>
  n == null ? '—' : n.toLocaleString('en-US');

export function formatDwell(minutes?: number | null): string {
  if (minutes == null) return '—';
  const total = Math.round(minutes * 60);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}min ${String(s).padStart(2, '0')}sec`;
}

export function formatHour(utcMs: number, timeZone = 'UTC'): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date(utcMs));
}

export function formatClock(ms?: number | null, tz = 'UTC'): string {
  if (ms == null) return '--';
  return new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(ms));
}

export function formatDwellClock(minutes?: number | null) {
  if (minutes == null) return '--';
  const total = Math.round(minutes);
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}