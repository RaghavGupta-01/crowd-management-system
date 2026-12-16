import type { EntryRecord } from '../../../types/entries';
import { formatClock, formatDwellClock } from '../../../utils/formatters';

export interface EntriesTableProps {
  rows?: EntryRecord[];
  timezone?: string;
  isLoading?: boolean;
  isError?: boolean;
  isStale?: boolean;
  onRetry?: () => void;
}

export function EntriesTable({
  rows = [],
  timezone = 'UTC',
  isLoading = false,
  isError = false,
  isStale = false,
  onRetry,
}: EntriesTableProps) {
  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-[8px] bg-white p-8 text-center">
        <p className="text-sm font-medium text-slate-700">
          Unable to load crowd entries.
        </p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="cursor-pointer rounded-[8px] bg-[rgba(0,148,144,1)] px-4 py-2 text-sm font-medium text-white transition hover:bg-[rgba(0,132,128,1)]"
          >
            Retry
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      className={`overflow-x-auto rounded-[8px] border border-[rgba(26,26,26,0.1)] bg-white transition-opacity ${isStale ? 'opacity-60' : 'opacity-100'
        }`}
    >
      <table className="w-full border-collapse text-left font-['IBM_Plex_Sans']">
        <thead>
          <tr className="bg-[#E8E8E8] font-['IBM_Plex_Sans'] text-[14px] font-semibold leading-[14px] tracking-[0.1px] text-[#0D0D0D]">
            <th className="min-w-[230px] py-5 pr-4 pl-6">Name</th>
            <th className="min-w-[230px] py-5 pr-4 pl-3">Sex</th>
            <th className="min-w-[230px] py-5 pr-4 pl-3">Entry</th>
            <th className="min-w-[230px] py-5 pr-4 pl-3">Exit</th>
            <th className="min-w-[230px] py-5 pr-4 pl-3">Dwell Time</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[rgba(26,26,26,0.1)] font-['IBM_Plex_Sans'] text-[14px] font-normal leading-[14px] tracking-[0.1px] text-[#696974]">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, idx) => (
              <tr key={idx}>
                {Array.from({ length: 5 }).map((__, colIdx) => (
                  <td
                    key={colIdx}
                    className={`py-3 pr-4 ${colIdx === 0 ? 'pl-6' : 'pl-3'}`}
                  >
                    <div className="h-4 w-24 animate-pulse rounded bg-slate-100" />
                  </td>
                ))}
              </tr>
            ))
          ) : rows.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                className="py-8 pr-4 pl-6 text-center text-sm text-slate-400"
              >
                No crowd entries found for today.
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr
                key={`${row.personId}-${row.entryUtc}`}
                className="hover:bg-slate-50/60"
              >
                <td className="py-3 pr-4 pl-6">{row.personName}</td>
                <td className="py-3 pr-4 pl-3 capitalize">{row.gender}</td>
                <td className="py-3 pr-4 pl-3">
                  {formatClock(row.entryUtc, timezone)}
                </td>
                <td className="py-3 pr-4 pl-3">
                  {formatClock(row.exitUtc, timezone)}
                </td>
                <td className="py-3 pr-4 pl-3">
                  {formatDwellClock(row.dwellMinutes)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
