import { apiClient } from './client';
import type { Site } from '../types/sites';

export const sitesApi = {
    getAll: async () => (await apiClient.get<Site[]>('/api/sites')).data,
};
