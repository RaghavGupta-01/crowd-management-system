import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { analyticsApi } from '../api/analytics';
import type { AnalyticsRequest } from '../types/analytics';
import {
    getDayKey,
    getHourKey,
    getTodayRange,
    getYesterdayRange,
    getYesterdaySoFarRange,
} from '../utils/dateRange';
import { getTrend } from '../utils/trend';
import { useSite } from './useSite';
import { useSocket } from './useSocket';

const TODAY_QUERY_OPTIONS = {
    staleTime: 60_000,
    refetchOnWindowFocus: false,
} as const;

export function useTodayVsYesterday(
    metric: string,
    fetchValue: (body: AnalyticsRequest) => Promise<number>,
) {
    const { site } = useSite();
    const { isConnected } = useSocket();
    const siteId = site?.siteId ?? '';
    const timezone = site?.timezone ?? 'UTC';
    const enabled = Boolean(site?.siteId);
    const day = getDayKey(timezone);
    const yesterdayRange = getYesterdaySoFarRange(timezone);

    const today = useQuery({
        queryKey: [metric, siteId, day, 'today'],
        queryFn: () => fetchValue({ siteId, ...getTodayRange(timezone) }),
        enabled,
        refetchInterval: isConnected ? false : 60_000,
        ...TODAY_QUERY_OPTIONS,
    });

    const yesterday = useQuery({
        queryKey: [metric, siteId, 'yesterday', yesterdayRange.toUtc],
        queryFn: () => fetchValue({ siteId, ...yesterdayRange }),
        enabled,
        staleTime: Infinity,
        gcTime: 60 * 60_000,
        placeholderData: keepPreviousData,
        refetchOnWindowFocus: false,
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
    const { isConnected } = useSocket();
    const siteId = site?.siteId ?? '';
    const timezone = site?.timezone ?? 'UTC';
    const enabled = Boolean(site?.siteId);
    const todayKey = getDayKey(timezone);
    const yesterdayKey = getDayKey(
        timezone,
        new Date(getYesterdayRange(timezone).fromUtc + 43_200_000),
    );

    return useQuery({
        queryKey: ['occupancy', siteId, todayKey],
        queryFn: () =>
            analyticsApi.getOccupancy({ siteId, ...getYesterdayRange(timezone) }),
        enabled,
        refetchInterval: isConnected ? false : 60_000,
        ...TODAY_QUERY_OPTIONS,
        select: (d) => {
            const todayBuckets = d.buckets.filter(
                (b) => getDayKey(timezone, new Date(b.utc)) === todayKey,
            );
            const yesterdayBuckets = d.buckets.filter(
                (b) => getDayKey(timezone, new Date(b.utc)) === yesterdayKey,
            );

            const latestBucket = todayBuckets.at(-1);
            const targetHour = latestBucket
                ? getHourKey(timezone, latestBucket.utc)
                : null;
            const yesterdaySameHour =
                targetHour != null
                    ? yesterdayBuckets.find(
                        (b) => getHourKey(timezone, b.utc) === targetHour,
                    )?.avg
                    : undefined;

            return {
                series: todayBuckets.map((b) => ({ time: b.utc, count: b.avg })),
                latest: latestBucket?.avg,
                yesterdaySameHour,
            };
        },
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

// Demographics hook
export function useDemographics() {
    const { site } = useSite();
    const siteId = site?.siteId ?? '';
    const timezone = site?.timezone ?? 'UTC';
    const enabled = Boolean(site?.siteId);

    return useQuery({
        queryKey: ['demographics', siteId, getDayKey(timezone)],
        queryFn: () =>
            analyticsApi.getDemographics({ siteId, ...getTodayRange(timezone) }),
        enabled,
        ...TODAY_QUERY_OPTIONS,
        select: (d) => {
            const series = d.buckets.map((b) => ({ time: b.utc, male: b.male, female: b.female }));
            const male = series.reduce((sum, p) => sum + p.male, 0);
            const female = series.reduce((sum, p) => sum + p.female, 0);
            const total = male + female;

            return {
                series,
                split: {
                    male,
                    female,
                    malePercent: total ? Math.round((male / total) * 100) : 0,
                    femalePercent: total ? 100 - Math.round((male / total) * 100) : 0,
                    hasData: total > 0,
                },
            };
        },
    });
}