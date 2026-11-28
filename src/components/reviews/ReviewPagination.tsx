import { ChevronRightIcon } from 'components/ui/icons';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { cn } from 'lib/cn';

interface ReviewPaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export function ReviewPagination({
  page,
  totalPages,
  onChange,
}: ReviewPaginationProps) {
  const { t } = useTranslation();
  if (totalPages <= 1) return null;

  const items = buildPages(page, totalPages);

  return (
    <nav
      className="mt-6 flex items-center justify-center gap-2 sm:justify-end"
      aria-label={t('reviews.pagination')}
    >
      {items.map((item, index) =>
        item === '...' ? (
          <span
            key={`ellipsis-${index}`}
            className="flex h-9 w-9 items-center justify-center text-sm text-text-secondary"
          >
            ...
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-current={item === page ? 'page' : undefined}
            className={cn(
              'flex h-9 w-9 items-center justify-center rounded-md border text-sm font-medium transition',
              item === page
                ? 'border-black text-text'
                : 'border-border text-text-secondary hover:border-black/40'
            )}
          >
            {item}
          </button>
        )
      )}

      <button
        type="button"
        aria-label={t('reviews.nextPage')}
        disabled={page >= totalPages}
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-text disabled:opacity-40"
      >
        <ChevronRightIcon />
      </button>
    </nav>
  );
}

function buildPages(page: number, total: number): Array<number | '...'> {
  if (total <= 5) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }
  if (page <= 2) return [1, 2, '...', total];
  if (page >= total - 1) return [1, '...', total - 1, total];
  return [1, '...', page, '...', total];
}
