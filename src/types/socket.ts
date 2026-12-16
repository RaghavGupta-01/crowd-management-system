export interface AlertPayload {
  eventId: string;
  ts: number;
  direction: 'entry' | 'exit' | (string & {});
  personId: string;
  personName: string;
  severity: 'low' | 'medium' | 'high' | (string & {});
  siteId: string;
  siteName: string;
  zoneId: string;
  zoneName: string;
}

export interface AlertItem {
  id: string;
  siteId: string;
  siteName: string;
  zoneName: string;
  personName: string;
  action: string;
  severity: string;
  timestamp: number;
}

export interface LiveOccupancyPayload {
  ts: number;
  siteId: string;
  siteOccupancy: number;
  zoneId: string;
  zoneOccupancy: number;
  genderCount?: {
    male: number;
    female: number;
  };
}

