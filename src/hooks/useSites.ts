import { useQuery } from '@tanstack/react-query';
import { sitesApi } from '../api/sites';

export const useSites = () =>
    useQuery({
        queryKey: ['sites'],
        queryFn: sitesApi.getAll,
        staleTime: Infinity,
        refetchOnWindowFocus: false,
    });