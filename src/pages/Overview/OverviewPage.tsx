import { PageHeader } from '../../components/PageHeader';
import {
  useDwell,
  useFootfall,
  useOccupancy,
  useYesterdayOccupancyLatest,
} from '../../hooks/useAnalytics';
import { formatDwell, formatNumber } from '../../utils/formatters';
import { formatTrendText, getTrend, type Trend } from '../../utils/trend';
import { OccupancyCards } from './components/OccupancyCards';

function toCardTrend(trend: Trend | null) {
  if (!trend || trend.direction === 'flat') return undefined;
  return trend.direction;
}

export function OverviewPage() {
  const occupancy = useOccupancy();
  const yesterdayOccupancy = useYesterdayOccupancyLatest();
  const footfall = useFootfall();
  const dwell = useDwell();

  const latestOccupancy = occupancy.data?.at(-1)?.count;
  const occupancyTrend = getTrend(latestOccupancy, yesterdayOccupancy.data);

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
    </div>
  );
}
