import type { AlertItem } from '../../types/socket';
import { formatHour } from '../../utils/formatters';

const SEVERITY_BADGE: Record<string, string> = {
  high: 'bg-[#B42018] text-white',
  medium: 'bg-[#FF9900] text-white',
  low: 'bg-[#00AB7B] text-white',
};

function formatAlertDate(ms: number, timeZone = 'UTC'): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    month: 'long',
    day: '2-digit',
    year: 'numeric',
  })
    .format(new Date(ms))
    .replace(',', '');
}

function formatActionLabel(action: string): string {
  const normalized = action.toLowerCase();
  if (normalized === 'entry') return 'Entered';
  if (normalized === 'exit') return 'Exited';
  return action;
}

export interface AlertCardProps {
  alert: AlertItem;
  timezone?: string;
  isActive?: boolean;
  onClick?: () => void;
}

export function AlertCard({
  alert,
  timezone = 'UTC',
  isActive = false,
  onClick,
}: AlertCardProps) {
  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`flex flex-col gap-[8px] rounded-[16px] border px-[12px] py-[16px] font-['IBM_Plex_Sans'] transition ${
        onClick ? 'cursor-pointer' : ''
      } ${
        isActive
          ? 'border-[#009490] bg-[#CEF2F1]'
          : 'border-[#D2D4D9] bg-white hover:border-slate-400'
      }`}
    >
      {/* Date & Time */}
      <div className="flex items-center gap-2">
        <span className="font-['IBM_Plex_Sans'] text-[14px] font-light leading-[14px] tracking-[0.1px] text-[#1E1E1F]">
          {formatAlertDate(alert.timestamp, timezone)}
        </span>
        <span className="font-['IBM_Plex_Sans'] text-[14px] font-normal leading-[14px] tracking-[0.1px] text-[#1E1E1F]">
          {formatHour(alert.timestamp, timezone)}
        </span>
      </div>

      {/* Person & Action */}
      <p className="w-fit text-center font-['IBM_Plex_Sans'] text-[16px] font-medium leading-[18px] tracking-[0.1px] capitalize text-[#1E1E1F]">
        {alert.personName} {formatActionLabel(alert.action)}
      </p>

      {/* Zone & Severity */}
      <div className="mt-0.5 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            className="h-3.5 w-3.5 shrink-0 text-[#1E1E1F]"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
            />
          </svg>
          <span className="truncate text-center font-['IBM_Plex_Sans'] text-[14px] font-light leading-[12px] tracking-[0.1px] text-[#1E1E1F]">
            {alert.zoneName}
          </span>
        </div>

        <span
          className={`shrink-0 rounded-[4px] px-2.5 py-0.5 text-xs font-medium capitalize ${
            SEVERITY_BADGE[alert.severity] ?? 'bg-slate-600 text-white'
          }`}
        >
          {alert.severity}
        </span>
      </div>
    </div>
  );
}
