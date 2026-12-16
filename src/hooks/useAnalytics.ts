import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '../api/analytics';
import { getDayKey, getTodayRange } from '../utils/dateRange';
import { useSite } from './useSite';

const QUERY_OPTIONS = {
  staleTime: 60_000,
  refetchOnWindowFocus: false,
} as const;

export function useOccupancy() {
  const { site } = useSite();
  const siteId = site?.siteId ?? '';
  const timezone = site?.timezone ?? 'UTC';
  const enabled = Boolean(site?.siteId);

  return useQuery({
    queryKey: ['occupancy', siteId, getDayKey(timezone)],
    queryFn: () =>
      analyticsApi.getOccupancy({ siteId, ...getTodayRange(timezone) }),
    enabled,
    ...QUERY_OPTIONS,
    select: (d) => d.buckets.map((b) => ({ time: b.utc, count: b.avg })),
  });
}

export function useFootfall() {
  const { site } = useSite();
  const siteId = site?.siteId ?? '';
  const timezone = site?.timezone ?? 'UTC';
  const enabled = Boolean(site?.siteId);

  return useQuery({
    queryKey: ['footfall', siteId, getDayKey(timezone)],
    queryFn: async () =>
      (await analyticsApi.getFootfall({ siteId, ...getTodayRange(timezone) }))
        .footfall,
    enabled,
    ...QUERY_OPTIONS,
  });
}

export function useDwell() {
  const { site } = useSite();
  const siteId = site?.siteId ?? '';
  const timezone = site?.timezone ?? 'UTC';
  const enabled = Boolean(site?.siteId);

  return useQuery({
    queryKey: ['dwell', siteId, getDayKey(timezone)],
    queryFn: async () =>
      (await analyticsApi.getDwell({ siteId, ...getTodayRange(timezone) }))
        .avgDwellMinutes,
    enabled,
    ...QUERY_OPTIONS,
  });
}
