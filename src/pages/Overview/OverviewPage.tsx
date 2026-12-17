import { PageHeader } from '../../components/PageHeader';
import { useDemographics, useDwell, useFootfall, useOccupancy } from '../../hooks/useAnalytics';
import { useSite } from '../../hooks/useSite';
import { useSocket } from '../../hooks/useSocket';
import { formatDwell, formatNumber } from '../../utils/formatters';
import { formatTrendText, getTrend, type Trend } from '../../utils/trend';
import { DemographicsCharts } from './components/DemographicsCharts';
import { OccupancyCards } from './components/OccupancyCards';
import { OverallOccupancyChart } from './components/OverallOccupancyChart';

function toCardTrend(trend: Trend | null) {
  if (!trend || trend.direction === 'flat') return undefined;
  return trend.direction;
}

export function OverviewPage() {
  const { site } = useSite();
  const { getLiveOccupancyPoint } = useSocket();
  const occupancy = useOccupancy();
  const footfall = useFootfall();
  const dwell = useDwell();
  const demographics = useDemographics();

  const livePoint = getLiveOccupancyPoint(site?.siteId);
  const latestOccupancy = livePoint?.count ?? occupancy.data?.latest;
  const occupancyTrend = getTrend(
    latestOccupancy,
    occupancy.data?.yesterdaySameHour,
  );

  return (
    <div className="flex w-full flex-col gap-3">
      <PageHeader title="Overview" />
      <OccupancyCards
        liveOccupancy={{
          value: formatNumber(
            latestOccupancy != null ? Math.round(latestOccupancy) : null,
          ),
          deltaText: formatTrendText(occupancyTrend),
          trend: toCardTrend(occupancyTrend),
          isLoading: occupancy.isLoading,
        }}
        footfall={{
          value: formatNumber(footfall.value),
          deltaText: formatTrendText(footfall.trend),
          trend: toCardTrend(footfall.trend),
          isLoading: footfall.isLoading,
        }}
        avgDwellTime={{
          value: formatDwell(dwell.value),
          deltaText: formatTrendText(dwell.trend),
          trend: toCardTrend(dwell.trend),
          isLoading: dwell.isLoading,
        }}
      />
      <OverallOccupancyChart
        data={occupancy.data?.series ?? []}
        livePoint={livePoint}
        timezone={site?.timezone}
        isLoading={occupancy.isLoading}
      />
      <DemographicsCharts
        series={demographics.data?.series ?? []}
        split={demographics.data?.split}
        livePoint={livePoint}
        timezone={site?.timezone}
        isLoading={demographics.isLoading}
      />
    </div>
  );
}
