import { PageHeader } from '../../components/PageHeader';
import { OccupancyCards } from './components/OccupancyCards';

export function OverviewPage() {
  return (
    <div className="flex w-full flex-col gap-3">
      <PageHeader title="Overview" />
      <OccupancyCards />
    </div>
  );
}
