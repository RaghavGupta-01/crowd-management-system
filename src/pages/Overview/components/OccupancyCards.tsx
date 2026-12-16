import { TrendDownIcon, TrendUpIcon } from '../../../icons';

export interface OccupancyMetric {
  value: string;
  deltaText?: string;
  trend?: 'up' | 'down';
  isLoading?: boolean;
}

export interface OccupancyCardsProps {
  liveOccupancy: OccupancyMetric;
  footfall: OccupancyMetric;
  avgDwellTime: OccupancyMetric;
}

function MetricCard({
  label,
  metric,
}: {
  label: string;
  metric: OccupancyMetric;
}) {
  return (
    <div className="flex w-full max-w-[195px] flex-1 flex-col gap-4">
      <p className="font-['IBM_Plex_Sans'] text-[16px] font-medium leading-[100%] tracking-[0px] capitalize text-[rgba(3,3,3,1)]">
        {label}
      </p>

      {metric.isLoading ? (
        <div className="space-y-3">
          <div className="h-7 w-24 animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-36 animate-pulse rounded bg-slate-100" />
        </div>
      ) : (
        <>
          <p className="w-fit text-center font-['IBM_Plex_Sans'] text-[24px] font-medium leading-[24px] tracking-[0.1px] text-[rgba(3,3,3,1)]">
            {metric.value}
          </p>
          {metric.deltaText && metric.trend && (
            <div className="flex flex-col gap-1">
              {metric.trend === 'up' ? <TrendUpIcon /> : <TrendDownIcon />}
              <span className="font-['IBM_Plex_Sans'] text-[14px] font-light leading-[14px] tracking-[0.1px] text-[rgba(3,3,3,1)]">
                {metric.deltaText}
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export function OccupancyCards({
  liveOccupancy,
  footfall,
  avgDwellTime,
}: OccupancyCardsProps) {
  return (
    <div className="flex flex-col gap-4 pt-3">
      <h2 className="w-fit text-center font-['IBM_Plex_Sans'] text-[18px] font-medium leading-[20px] tracking-[0.02em] text-[rgba(29,29,27,1)]">
        Occupancy
      </h2>

      <div className="flex flex-col gap-3 lg:flex-row">
        <div className="flex flex-1 flex-col gap-20 rounded-[8px] bg-[rgba(255,255,255,1)] p-4 sm:flex-row sm:items-stretch lg:flex-[2]">
          <MetricCard label="Live Occupancy" metric={liveOccupancy} />
          <span
            aria-hidden="true"
            className="hidden w-px bg-slate-100 sm:block"
          />
          <MetricCard label="Today's Footfall" metric={footfall} />
        </div>

        <div className="flex flex-1 flex-col gap-4 rounded-[8px] bg-[rgba(255,255,255,1)] p-4">
          <MetricCard label="Avg Dwell Time" metric={avgDwellTime} />
        </div>
      </div>
    </div>
  );
}
