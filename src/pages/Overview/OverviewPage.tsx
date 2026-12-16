import { PageHeader } from '../../components/PageHeader';
import { useDwell, useFootfall, useOccupancy } from '../../hooks/useAnalytics';
import { formatDwell, formatNumber } from '../../utils/formatters';
import { OccupancyCards } from './components/OccupancyCards';

export function OverviewPage() {
  const occupancy = useOccupancy();
  const footfall = useFootfall();
  const dwell = useDwell();

  const latestOccupancy = occupancy.data?.at(-1)?.count;

  return (
    <div className="flex w-full flex-col gap-3">
      <PageHeader title="Overview" />
      <OccupancyCards
        liveOccupancy={{
          value: formatNumber(
            latestOccupancy != null ? Math.round(latestOccupancy) : null,
          ),
          isLoading: occupancy.isLoading,
        }}
        footfall={{
          value: formatNumber(footfall.data),
          isLoading: footfall.isLoading,
        }}
        avgDwellTime={{
          value: formatDwell(dwell.data),
          isLoading: dwell.isLoading,
        }}
      />
    </div>
  );
}
