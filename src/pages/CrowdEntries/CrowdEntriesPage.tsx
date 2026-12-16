import { EntriesTable } from './components/EntriesTable';
import { PageHeader } from '../../components/PageHeader';
import { useEntries } from '../../hooks/useEntries';
import { useSite } from '../../hooks/useSite';

export function CrowdEntriesPage() {
  const { site } = useSite();
  const { data, isLoading, isError, isPlaceholderData, refetch } =
    useEntries(1);

  return (
    <div className="flex w-full flex-col gap-3">
      <PageHeader title="Crowd Entries" />
      <EntriesTable
        rows={data?.records}
        timezone={site?.timezone}
        isLoading={isLoading}
        isError={isError}
        isStale={isPlaceholderData}
        onRetry={refetch}
      />
    </div>
  );
}
