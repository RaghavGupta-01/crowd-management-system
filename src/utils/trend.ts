export interface Trend {
  percent: number;
  direction: 'up' | 'down' | 'flat';
}

export function getTrend(
  current?: number | null,
  previous?: number | null,
): Trend | null {
  if (current == null || previous == null || previous === 0) return null;
  const percent = Math.round(((current - previous) / previous) * 100);
  return {
    percent: Math.abs(percent),
    direction: percent > 0 ? 'up' : percent < 0 ? 'down' : 'flat',
  };
}

export function formatTrendText(trend: Trend | null): string | undefined {
  if (!trend) return undefined;
  if (trend.direction === 'flat') return '0% Same as yesterday';
  return `${trend.percent}% ${trend.direction === 'up' ? 'More' : 'Less'} than yesterday`;
}
