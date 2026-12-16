import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatHour } from '../../../utils/formatters';

export interface OccupancyPoint {
  time: number;
  count: number;
}

export interface OverallOccupancyChartProps {
  data: OccupancyPoint[];
  timezone?: string;
  isLoading?: boolean;
}

function LiveReferenceLabel({
  viewBox,
}: {
  viewBox?: { x?: number; y?: number };
}) {
  const x = viewBox?.x ?? 0;
  const y = viewBox?.y ?? 0;

  return (
    <g transform={`translate(${x}, ${y - 24})`}>
      <rect x={-10} y={0} width={20} height={36} rx={4} fill="#b91c1c" />
      <text
        x={0}
        y={18}
        fill="#ffffff"
        fontSize={9}
        fontWeight={600}
        textAnchor="middle"
        dominantBaseline="central"
        transform="rotate(-90 0 18)"
      >
        LIVE
      </text>
    </g>
  );
}

export function OverallOccupancyChart({
  data,
  timezone = 'UTC',
  isLoading = false,
}: OverallOccupancyChartProps) {
  const latestTime = data.at(-1)?.time;

  return (
    <div className="flex flex-col gap-4 rounded-[8px] bg-white p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-['IBM_Plex_Sans'] text-[16px] font-medium text-[rgba(3,3,3,1)]">
          Overall Occupancy
        </h3>

        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-[rgba(0,148,144,1)]"
          />
          <span className="font-['IBM_Plex_Sans'] text-xs font-normal text-slate-500">
            Occupancy
          </span>
        </div>
      </div>

      {isLoading ? (
        <div className="h-[260px] w-full animate-pulse rounded bg-slate-100" />
      ) : data.length === 0 ? (
        <div className="flex h-[260px] items-center justify-center text-sm text-slate-400">
          No occupancy data available for today.
        </div>
      ) : (
        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 28, right: 20, left: 8, bottom: 20 }}
            >
              <defs>
                <linearGradient id="occupancyFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#009490" stopOpacity={0.18} />
                  <stop offset="100%" stopColor="#009490" stopOpacity={0.02} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />

              <XAxis
                dataKey="time"
                tickFormatter={(value) => formatHour(Number(value), timezone)}
                tick={{ fontSize: 12, fill: '#64748b' }}
                axisLine={{ stroke: '#cbd5e1' }}
                tickLine={false}
                label={{
                  value: 'Time',
                  position: 'insideBottom',
                  offset: -12,
                  fontSize: 12,
                  fontWeight: 500,
                  fill: '#334155',
                }}
              />

              <YAxis
                tick={{ fontSize: 12, fill: '#64748b' }}
                axisLine={{ stroke: '#cbd5e1' }}
                tickLine={false}
                width={44}
                label={{
                  value: 'Count',
                  angle: -90,
                  position: 'insideLeft',
                  offset: 4,
                  fontSize: 12,
                  fontWeight: 500,
                  fill: '#334155',
                }}
              />

              <Tooltip
                labelFormatter={(value) => formatHour(Number(value), timezone)}
                formatter={(value) => [
                  Math.round(Number(value ?? 0)),
                  'Occupancy',
                ]}
                contentStyle={{
                  borderRadius: 8,
                  borderColor: '#e2e8f0',
                  fontSize: 12,
                }}
              />

              <Area
                type="monotone"
                dataKey="count"
                stroke="#009490"
                strokeWidth={2}
                fill="url(#occupancyFill)"
                isAnimationActive={false}
              />

              {latestTime != null && (
                <ReferenceLine
                  x={latestTime}
                  stroke="#b91c1c"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  label={<LiveReferenceLabel />}
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
