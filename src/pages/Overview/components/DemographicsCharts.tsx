import { useMemo } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { LiveOccupancyPoint } from '../../../context/socketContext';
import { FemaleIcon, MaleIcon } from '../../../icons';
import { formatHour } from '../../../utils/formatters';
import { LiveReferenceLabel } from './LiveReferenceLabel';

const ONE_HOUR_MS = 3_600_000;

export interface DemographicsPoint {
  time: number;
  male: number;
  female: number;
}

export interface DemographicsSplit {
  male: number;
  female: number;
  malePercent: number;
  femalePercent: number;
  hasData: boolean;
}

export interface DemographicsChartsProps {
  series: DemographicsPoint[];
  split?: DemographicsSplit;
  livePoint?: LiveOccupancyPoint;
  timezone?: string;
  isLoading?: boolean;
}

const MALE_COLOR = '#6fa1a1';
const FEMALE_COLOR = '#a3dad8';

export function DemographicsCharts({
  series,
  split,
  livePoint,
  timezone = 'UTC',
  isLoading = false,
}: DemographicsChartsProps) {
  const activeSplit = useMemo(() => {
    if (livePoint?.male != null && livePoint?.female != null) {
      const total = livePoint.male + livePoint.female;
      const malePercent = total ? Math.round((livePoint.male / total) * 100) : 0;
      const femalePercent = total ? 100 - malePercent : 0;
      return {
        male: livePoint.male,
        female: livePoint.female,
        malePercent,
        femalePercent,
        hasData: total > 0,
      };
    }
    return split;
  }, [livePoint, split]);

  const chartSeries = useMemo(() => {
    if (livePoint?.male == null || livePoint?.female == null) return series;
    const nextPoint: DemographicsPoint = {
      time: livePoint.time,
      male: livePoint.male,
      female: livePoint.female,
    };
    if (series.length === 0) return [nextPoint];

    const last = series[series.length - 1];
    if (nextPoint.time > last.time) {
      return [...series, nextPoint];
    }

    return series.map((point, idx) =>
      idx === series.length - 1
        ? { ...point, male: nextPoint.male, female: nextPoint.female }
        : point,
    );
  }, [series, livePoint]);

  const latestTime = chartSeries.at(-1)?.time;

  const hourTicks = useMemo(() => {
    const baseTicks = series.map((d) => d.time);
    const anchor =
      baseTicks.at(-1) ??
      (latestTime != null
        ? Math.floor(latestTime / ONE_HOUR_MS) * ONE_HOUR_MS
        : null);

    if (anchor == null) return baseTicks;

    const endHour =
      latestTime != null && latestTime > anchor
        ? Math.floor(latestTime / ONE_HOUR_MS) * ONE_HOUR_MS
        : anchor;

    const ticks = [...baseTicks];
    for (let t = anchor + ONE_HOUR_MS; t <= endHour + 2 * ONE_HOUR_MS; t += ONE_HOUR_MS) {
      ticks.push(t);
    }
    return ticks;
  }, [series, latestTime]);

  const maxTick = hourTicks.at(-1);

  const maleCount = activeSplit?.male ?? 0;
  const femaleCount = activeSplit?.female ?? 0;
  const malePercent = activeSplit?.malePercent ?? 0;
  const femalePercent = activeSplit?.femalePercent ?? 0;
  const hasData = activeSplit?.hasData ?? false;

  const pieData = hasData
    ? [
      { name: 'Males', value: malePercent, count: maleCount, color: MALE_COLOR },
      { name: 'Females', value: femalePercent, count: femaleCount, color: FEMALE_COLOR },
    ]
    : [{ name: 'Empty', value: 100, count: 0, color: '#e2e8f0' }];

  return (
    <div className="flex flex-col gap-4 pt-3">
      <h2 className="w-fit text-center font-['IBM_Plex_Sans'] text-[18px] font-medium leading-[20px] tracking-[0.02em] text-[rgba(29,29,27,1)]">
        Demographics
      </h2>

      <div className="flex flex-col gap-3 lg:flex-row">

        <div className="flex w-full shrink-0 flex-col justify-between gap-4 rounded-[8px] bg-white p-4 lg:w-[300px]">
          <h3 className="font-['IBM_Plex_Sans'] text-[16px] font-medium text-[rgba(3,3,3,1)]">
            Chart of Demographics
          </h3>

          {isLoading ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-6 py-4">
              <div className="h-[170px] w-[170px] animate-pulse rounded-full bg-slate-100" />
              <div className="w-full space-y-2">
                <div className="h-4 w-28 animate-pulse rounded bg-slate-100" />
                <div className="h-4 w-32 animate-pulse rounded bg-slate-100" />
              </div>
            </div>
          ) : (
            <>
              <div className="relative mx-auto h-[185px] w-[185px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={58}
                      outerRadius={80}
                      startAngle={90}
                      endAngle={-270}
                      paddingAngle={hasData ? 4 : 0}
                      cornerRadius={hasData ? 6 : 0}
                      stroke="none"
                      isAnimationActive={false}
                    >
                      {pieData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    {hasData && (
                      <Tooltip
                        formatter={(_value, _name, item) => [
                          Math.round(Number(item?.payload?.count ?? 0)),
                          String(item?.name ?? ''),
                        ]}
                        wrapperStyle={{ zIndex: 20 }}
                        contentStyle={{
                          borderRadius: 8,
                          borderColor: '#e2e8f0',
                          fontSize: 12,
                        }}
                      />
                    )}
                  </PieChart>
                </ResponsiveContainer>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-['IBM_Plex_Sans'] text-xs text-slate-500">
                    Total Crowd
                  </span>
                  <span className="font-['IBM_Plex_Sans'] text-lg font-semibold text-[rgba(3,3,3,1)]">
                    {hasData ? '100%' : '0%'}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 px-1">
                <div className="flex items-center gap-2.5 font-['IBM_Plex_Sans'] text-sm text-slate-800">
                  <MaleIcon />
                  <span>
                    <strong className="font-semibold">{malePercent}%</strong>{' '}
                    Males
                  </span>
                </div>
                <div className="flex items-center gap-2.5 font-['IBM_Plex_Sans'] text-sm text-slate-800">
                  <FemaleIcon />
                  <span>
                    <strong className="font-semibold">{femalePercent}%</strong>{' '}
                    Females
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-4 rounded-[8px] bg-white p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-['IBM_Plex_Sans'] text-[16px] font-medium text-[rgba(3,3,3,1)]">
              Demographics Analysis
            </h3>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: MALE_COLOR }}
                />
                <span className="font-['IBM_Plex_Sans'] text-xs text-slate-500">
                  Male
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: FEMALE_COLOR }}
                />
                <span className="font-['IBM_Plex_Sans'] text-xs text-slate-500">
                  Female
                </span>
              </div>
            </div>
          </div>

          {isLoading ? (
            <div className="h-[260px] w-full animate-pulse rounded bg-slate-100" />
          ) : chartSeries.length === 0 ? (
            <div className="flex h-[260px] items-center justify-center text-sm text-slate-400">
              No demographics data available for today.
            </div>
          ) : (
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartSeries}
                  margin={{ top: 28, right: 20, left: 8, bottom: 20 }}
                >
                  <defs>
                    <linearGradient id="maleFill" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor={MALE_COLOR}
                        stopOpacity={0.18}
                      />
                      <stop
                        offset="100%"
                        stopColor={MALE_COLOR}
                        stopOpacity={0.02}
                      />
                    </linearGradient>
                    <linearGradient id="femaleFill" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor={FEMALE_COLOR}
                        stopOpacity={0.2}
                      />
                      <stop
                        offset="100%"
                        stopColor={FEMALE_COLOR}
                        stopOpacity={0.02}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />

                  <XAxis
                    dataKey="time"
                    type="number"
                    scale="time"
                    domain={['dataMin', maxTick ?? 'dataMax']}
                    ticks={hourTicks.length > 0 ? hourTicks : undefined}
                    tickFormatter={(value) =>
                      formatHour(Number(value), timezone)
                    }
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
                    labelFormatter={(value) =>
                      formatHour(Number(value), timezone)
                    }
                    formatter={(value, name) => [
                      Math.round(Number(value ?? 0)),
                      name === 'male' ? 'Male' : 'Female',
                    ]}
                    contentStyle={{
                      borderRadius: 8,
                      borderColor: '#e2e8f0',
                      fontSize: 12,
                    }}
                  />

                  <Area
                    type="monotone"
                    dataKey="male"
                    stroke={MALE_COLOR}
                    strokeWidth={2}
                    fill="url(#maleFill)"
                    isAnimationActive={false}
                  />
                  <Area
                    type="monotone"
                    dataKey="female"
                    stroke={FEMALE_COLOR}
                    strokeWidth={2}
                    fill="url(#femaleFill)"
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
      </div>
    </div>
  );
}
