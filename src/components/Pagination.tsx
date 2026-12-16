export interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

function getPageNumbers(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 4) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  if (current <= 2) {
    return [1, 2, 3, 'ellipsis', total];
  }

  if (current >= total - 1) {
    return [1, 'ellipsis', total - 2, total - 1, total];
  }

  return [
    1,
    ...(current > 3 ? (['ellipsis'] as const) : []),
    current - 1,
    current,
    current + 1,
    ...(current < total - 2 ? (['ellipsis'] as const) : []),
    total,
  ];
}

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  const items = getPageNumbers(page, totalPages);

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        aria-label="Previous page"
        className="flex h-[24px] w-[24px] cursor-pointer items-center justify-center p-[4px] text-lg text-[#161616] transition hover:text-[#009490] disabled:cursor-not-allowed disabled:opacity-35"
      >
        &lsaquo;
      </button>

      {items.map((item, idx) =>
        item === 'ellipsis' ? (
          <span
            key={`ellipsis-${idx}`}
            className="flex h-[24px] w-[24px] items-center justify-center rounded-[4px] border border-[#161616] font-['IBM_Plex_Sans_Arabic','IBM_Plex_Sans',sans-serif] text-[14px] font-normal leading-[20px] tracking-[0em] text-[#161616] select-none"
          >
            ...
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-current={item === page ? 'page' : undefined}
            className="flex h-[24px] w-[24px] cursor-pointer flex-col items-center justify-center transition hover:text-[#009490]"
          >
            <span className="font-['IBM_Plex_Sans_Arabic','IBM_Plex_Sans',sans-serif] text-[14px] font-normal leading-[20px] tracking-[0em] text-[#161616]">
              {item}
            </span>
            {item === page && (
              <span
                aria-hidden="true"
                className="h-[3px] w-[16px] rounded-full bg-[#009490]"
              />
            )}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
        aria-label="Next page"
        className="flex h-[24px] w-[24px] cursor-pointer items-center justify-center p-[4px] text-lg text-[#161616] transition hover:text-[#009490] disabled:cursor-not-allowed disabled:opacity-35"
      >
        &rsaquo;
      </button>
    </nav>
  );
}
