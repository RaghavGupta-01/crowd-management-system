import { apiClient } from './client';
import type { AnalyticsRequest, FootfallResponse, DwellResponse, OccupancyResponse, DemographicsResponse } from '../types/analytics';

const post = async <T>(path: string, body: AnalyticsRequest) =>
  (await apiClient.post<T>(`/api/analytics/${path}`, body)).data;

export const analyticsApi = {
  getFootfall: (b: AnalyticsRequest) => post<FootfallResponse>('footfall', b),
  getDwell: (b: AnalyticsRequest) => post<DwellResponse>('dwell', b),
  getOccupancy: (b: AnalyticsRequest) => post<OccupancyResponse>('occupancy', b),
  getDemographics: (b: AnalyticsRequest) => post<DemographicsResponse>('demographics', b),
};