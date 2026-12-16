import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '../../components/PageHeader';
import { Pagination } from '../../components/Pagination';
import { useEntries } from '../../hooks/useEntries';
import { useSite } from '../../hooks/useSite';
import { EntriesTable } from './components/EntriesTable';

export function CrowdEntriesPage() {
  const { site } = useSite();
  const [params, setParams] = useSearchParams();
  const rawPage = Number(params.get('page'));
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const { data, isLoading, isError, isPlaceholderData, refetch } =
    useEntries(page);

  const siteId = site?.siteId;
  const prevSite = useRef(siteId);
  useEffect(() => {
    if (prevSite.current && siteId && prevSite.current !== siteId) {
      setParams({}, { replace: true });
    }
    prevSite.current = siteId;
  }, [siteId, setParams]);

  return (
    <div className="flex w-full flex-col gap-3">
      <PageHeader title="Crowd Entries" />
      <div className="flex w-full flex-col gap-4">
        <EntriesTable
          rows={data?.records}
          timezone={site?.timezone}
          isLoading={isLoading}
          isError={isError}
          isStale={isPlaceholderData}
          onRetry={refetch}
        />
        {data && data.totalPages > 1 && (
          <Pagination
            page={page}
            totalPages={data.totalPages}
            onChange={(p) => setParams({ page: String(p) })}
          />
        )}
      </div>
    </div>
  );
}
