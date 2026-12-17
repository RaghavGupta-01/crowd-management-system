import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { entriesApi } from '../api/entries';
import { getDayKey, getTodayRange } from '../utils/dateRange';
import { useSite } from './useSite';
import { useSocket } from './useSocket';

export const ENTRIES_PAGE_SIZE = 10;

export function useEntries(pageNumber: number) {
  const { site } = useSite();
  const { isConnected } = useSocket();
  const siteId = site?.siteId ?? '';
  const timezone = site?.timezone ?? 'UTC';
  const enabled = Boolean(site?.siteId);

  return useQuery({
    queryKey: [
      'entries',
      siteId,
      getDayKey(timezone),
      pageNumber,
      ENTRIES_PAGE_SIZE,
    ],
    queryFn: () =>
      entriesApi.getEntries({
        siteId,
        ...getTodayRange(timezone),
        pageNumber,
        pageSize: ENTRIES_PAGE_SIZE,
      }),
    enabled,
    refetchInterval: isConnected ? false : 60_000,
    placeholderData: keepPreviousData,
    staleTime: 30_000,
    refetchOnWindowFocus: false,
  });
}
