export interface AnalyticsRequest {
  siteId: string;
  fromUtc: number;
  toUtc: number;
}

export interface FootfallResponse extends AnalyticsRequest {
  footfall: number;
}

export interface DwellResponse extends AnalyticsRequest {
  avgDwellMinutes: number;
  dwellRecords: number; 
}

export interface OccupancyBucket {
  utc: number;
  local: string; // "dd/MM/yyyy HH:mm:ss"
  avg: number;
}

export interface OccupancyResponse extends AnalyticsRequest {
  timezone: string;
  buckets: OccupancyBucket[];
}