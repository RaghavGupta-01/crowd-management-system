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
      className={`overflow-x-auto rounded-[8px] bg-white transition-opacity ${isStale ? 'opacity-60' : 'opacity-100'
        }`}
    >
      <table className="w-full border-collapse text-left font-['IBM_Plex_Sans'] text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600">
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Sex</th>
            <th className="px-4 py-3">Entry</th>
            <th className="px-4 py-3">Exit</th>
            <th className="px-4 py-3">Dwell Time</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-slate-800">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, idx) => (
              <tr key={idx}>
                {Array.from({ length: 5 }).map((__, colIdx) => (
                  <td key={colIdx} className="px-4 py-3.5">
                    <div className="h-4 w-24 animate-pulse rounded bg-slate-100" />
                  </td>
                ))}
              </tr>
            ))
          ) : rows.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                className="px-4 py-8 text-center text-sm text-slate-400"
              >
                No crowd entries found for today.
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={`${row.personId}-${row.entryUtc}`} className="hover:bg-slate-50/60">
                <td className="px-4 py-3 font-medium text-slate-900">
                  {row.personName}
                </td>
                <td className="px-4 py-3 capitalize">{row.gender}</td>
                <td className="px-4 py-3">{formatClock(row.entryUtc, timezone)}</td>
                <td className="px-4 py-3">{formatClock(row.exitUtc, timezone)}</td>
                <td className="px-4 py-3">{formatDwellClock(row.dwellMinutes)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
