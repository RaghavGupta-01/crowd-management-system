export interface EntriesRequest {
    siteId: string;
    fromUtc: number;
    toUtc: number;
    pageSize: number;
    pageNumber: number;
}
export type Gender = 'male' | 'female';

export interface EntryRecord {
    personId: string;
    personName: string;
    gender: Gender | string;
    zoneId: string;
    zoneName: string;
    severity: string;
    entryUtc: number;
    entryLocal: string | null;
    exitUtc: number | null;
    exitLocal: string | null;
    dwellMinutes: number | null;
}

export interface EntriesResponse extends EntriesRequest {
    totalRecords: number;
    totalPages: number;
    records: EntryRecord[];
}
