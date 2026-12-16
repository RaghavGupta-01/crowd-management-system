import { apiClient } from './client';
import type { EntriesRequest, EntriesResponse } from '../types/entries';

export const entriesApi = {
  getEntries: async (body: EntriesRequest) =>
    (await apiClient.post<EntriesResponse>('/api/analytics/entry-exit', body)).data,
};
