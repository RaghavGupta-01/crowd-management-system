import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '../api/analytics';
import type { AnalyticsRequest } from '../types/analytics';
import {
    getDayKey,
    getTodayRange,
    getYesterdaySoFarRange,
} from '../utils/dateRange';
import { getTrend } from '../utils/trend';
import { useSite } from './useSite';

const QUERY_OPTIONS = {
    staleTime: 60_000,
    refetchOnWindowFocus: false,
} as const;

export function useTodayVsYesterday(
    metric: string,
    fetchValue: (body: AnalyticsRequest) => Promise<number>,
) {
    const { site } = useSite();
    const siteId = site?.siteId ?? '';
    const timezone = site?.timezone ?? 'UTC';
    const enabled = Boolean(site?.siteId);
    const day = getDayKey(timezone);

    const today = useQuery({
        queryKey: [metric, siteId, day, 'today'],
        queryFn: () => fetchValue({ siteId, ...getTodayRange(timezone) }),
        enabled,
        ...QUERY_OPTIONS,
    });

    const yesterday = useQuery({
        queryKey: [metric, siteId, day, 'yesterday'],
        queryFn: () => fetchValue({ siteId, ...getYesterdaySoFarRange(timezone) }),
        enabled,
        ...QUERY_OPTIONS,
    });

    return {
        value: today.data,
        trend: getTrend(today.data, yesterday.data),
        isLoading: today.isLoading,
        isError: today.isError,
        refetch: today.refetch,
    };
}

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

export function useYesterdayOccupancyLatest() {
    const { site } = useSite();
    const siteId = site?.siteId ?? '';
    const timezone = site?.timezone ?? 'UTC';
    const enabled = Boolean(site?.siteId);

    return useQuery({
        queryKey: ['occupancy', siteId, getDayKey(timezone), 'yesterday'],
        queryFn: () =>
            analyticsApi.getOccupancy({
                siteId,
                ...getYesterdaySoFarRange(timezone),
            }),
        enabled,
        ...QUERY_OPTIONS,
        select: (d) => d.buckets.at(-1)?.avg,
    });
}

export const useFootfall = () =>
    useTodayVsYesterday(
        'footfall',
        async (b) => (await analyticsApi.getFootfall(b)).footfall,
    );

export const useDwell = () =>
    useTodayVsYesterday(
        'dwell',
        async (b) => (await analyticsApi.getDwell(b)).avgDwellMinutes,
    );
