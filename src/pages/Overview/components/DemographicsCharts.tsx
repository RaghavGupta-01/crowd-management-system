import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatHour } from '../../../utils/formatters';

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
  timezone?: string;
  isLoading?: boolean;
}

const MALE_COLOR = '#6fa1a1';
const FEMALE_COLOR = '#a3dad8';

function MaleIcon() {
  return (
    <svg width="12" height="31" viewBox="0 0 12 31" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 6.08929C7.65685 6.08929 9 4.72615 9 3.04464C9 1.36313 7.65685 0 6 0C4.34315 0 3 1.36313 3 3.04464C3 4.72615 4.34315 6.08929 6 6.08929Z" fill="#2A7F7D" fill-opacity="0.6" />
      <path d="M0 12.1786V17.7143C0 18.0079 0.114935 18.2895 0.31952 18.4972C0.524105 18.7048 0.801582 18.8214 1.09091 18.8214H2.72727V29.3393C2.72727 29.7797 2.89967 30.2022 3.20655 30.5136C3.51343 30.825 3.92965 31 4.36364 31H7.63636C8.07035 31 8.48657 30.825 8.79345 30.5136C9.10033 30.2022 9.27273 29.7797 9.27273 29.3393V18.8214H10.9091C11.1984 18.8214 11.4759 18.7048 11.6805 18.4972C11.8851 18.2895 12 18.0079 12 17.7143V12.1786C12 10.5636 11.3679 9.01477 10.2426 7.8728C9.11742 6.73084 7.5913 6.08929 6 6.08929C4.4087 6.08929 2.88258 6.73084 1.75736 7.8728C0.632141 9.01477 0 10.5636 0 12.1786Z" fill="#2A7F7D" fill-opacity="0.6" />
      <path d="M10.3636 18.8214V12.1786C10.3636 12.0318 10.3061 11.891 10.2039 11.7871C10.1016 11.6833 9.96282 11.625 9.81816 11.625C9.6735 11.625 9.53476 11.6833 9.43246 11.7871C9.33017 11.891 9.27271 12.0318 9.27271 12.1786V18.8214H10.3636Z" fill="#2A7F7D" fill-opacity="0.6" />
      <path d="M2.72726 18.8214V12.1786C2.72726 12.0318 2.66979 11.891 2.5675 11.7871C2.46521 11.6833 2.32647 11.625 2.18181 11.625C2.03714 11.625 1.89841 11.6833 1.79611 11.7871C1.69382 11.891 1.63635 12.0318 1.63635 12.1786V18.8214H2.72726Z" fill="#2A7F7D" fill-opacity="0.6" />
      <path d="M6.54544 31V21.0357C6.54544 20.8889 6.48797 20.7481 6.38568 20.6443C6.28339 20.5404 6.14465 20.4821 5.99998 20.4821C5.85532 20.4821 5.71658 20.5404 5.61429 20.6443C5.512 20.7481 5.45453 20.8889 5.45453 21.0357V31H6.54544Z" fill="#2A7F7D" fill-opacity="0.6" />
    </svg>
  );
}

function FemaleIcon() {
  return (
    <svg width="12" height="31" viewBox="0 0 12 31" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.01483 6.08923C4.72606 6.08923 3.48034 6.65564 2.50543 7.68488C1.53052 8.71413 0.891551 10.1375 0.705346 11.6946L0.0142674 17.4743C-0.0139334 17.7102 -0.000223403 17.9507 0.0544667 18.1795C0.109157 18.4083 0.203545 18.6201 0.331217 18.8004C0.458889 18.9807 0.616852 19.1254 0.794374 19.2245C0.971896 19.3236 1.16481 19.3749 1.36002 19.3749H10.64C10.8345 19.3749 11.0267 19.324 11.2037 19.2256C11.3807 19.1271 11.5384 18.9835 11.666 18.8043C11.7937 18.6251 11.8884 18.4146 11.9437 18.1869C11.9991 17.9592 12.0138 17.7197 11.9869 17.4845L11.3291 11.7348C11.15 10.1693 10.5135 8.73567 9.53683 7.69815C8.56021 6.66063 7.30933 6.08921 6.01483 6.08923Z" fill="#47B2B0" fill-opacity="0.4" />
      <path d="M6.00002 6.08929C7.37708 6.08929 8.49342 4.72615 8.49342 3.04464C8.49342 1.36313 7.37708 0 6.00002 0C4.62295 0 3.50662 1.36313 3.50662 3.04464C3.50662 4.72615 4.62295 6.08929 6.00002 6.08929Z" fill="#47B2B0" fill-opacity="0.4" />
      <path d="M3.01701 11.625L1.69324 22.6964H10.3068L9.04014 11.625" fill="#47B2B0" fill-opacity="0.4" />
      <path d="M7.41835 31H4.58141C4.35136 31 4.1299 30.8933 3.9619 30.7014C3.7939 30.5095 3.69193 30.2468 3.67663 29.9665L3.27982 22.6964H8.71995L8.32305 29.9665C8.30775 30.2467 8.20579 30.5094 8.0378 30.7013C7.86982 30.8932 7.64839 31 7.41835 31Z" fill="#47B2B0" fill-opacity="0.4" />
      <path d="M5.54654 31V24.9107C5.54654 24.7639 5.5943 24.6231 5.67932 24.5193C5.76434 24.4155 5.87965 24.3572 5.99988 24.3572C6.12012 24.3572 6.23543 24.4155 6.32045 24.5193C6.40547 24.6231 6.45323 24.7639 6.45323 24.9107V31H5.54654Z" fill="#47B2B0" fill-opacity="0.4" />
      <path d="M9.94235 11.5485C9.93567 11.4749 9.91698 11.4037 9.88738 11.3392C9.85778 11.2746 9.81788 11.2179 9.77002 11.1725C9.72217 11.127 9.66734 11.0938 9.60878 11.0747C9.55022 11.0556 9.48912 11.051 9.42909 11.0612C9.36906 11.0715 9.31131 11.0963 9.25928 11.1342C9.20724 11.1722 9.16197 11.2225 9.12613 11.2822C9.0903 11.3419 9.06463 11.4098 9.05065 11.4818C9.03667 11.5538 9.03465 11.6285 9.04473 11.7015L9.9224 19.375H10.8378L9.94235 11.5485Z" fill="#47B2B0" fill-opacity="0.4" />
      <path d="M2.62941 11.0769C2.51049 11.0563 2.38973 11.094 2.29342 11.1816C2.1971 11.2692 2.13304 11.3998 2.11519 11.5448L1.17871 19.375H2.09519L3.0124 11.7049C3.02975 11.5597 2.99916 11.4119 2.92735 11.2941C2.85554 11.1764 2.74838 11.0983 2.62941 11.0769Z" fill="#47B2B0" fill-opacity="0.4" />
    </svg>

  );
}


export function DemographicsCharts({
  series,
  split,
  timezone = 'UTC',
  isLoading = false,
}: DemographicsChartsProps) {
  const malePercent = split?.malePercent ?? 0;
  const femalePercent = split?.femalePercent ?? 0;
  const hasData = split?.hasData ?? false;

  const pieData = hasData
    ? [
      { name: 'Males', value: malePercent, color: MALE_COLOR },
      { name: 'Females', value: femalePercent, color: FEMALE_COLOR },
    ]
    : [{ name: 'Empty', value: 100, color: '#e2e8f0' }];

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
          ) : series.length === 0 ? (
            <div className="flex h-[260px] items-center justify-center text-sm text-slate-400">
              No demographics data available for today.
            </div>
          ) : (
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={series}
                  margin={{ top: 16, right: 16, left: 8, bottom: 20 }}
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
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
