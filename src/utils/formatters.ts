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
