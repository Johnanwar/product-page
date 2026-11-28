import { StarIcon } from 'components/ui/icons';
import { StarRating } from 'components/reviews/StarRating';
import { REVIEW_SUMMARY } from 'features/product/data/reviewsData';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

export function ReviewsSummary() {
  const { t } = useTranslation();
  const { average, totalLabel, distribution, totalCount } = REVIEW_SUMMARY;
  const maxCount = Math.max(...distribution.map((item) => item.count), 1);
  const ring = 2 * Math.PI * 42;
  const progress = Math.min(average / 5, 1);

  return (
    <div className="rounded-lg border border-dashed border-border p-4 sm:p-6">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <div className="relative h-24 w-24 shrink-0">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-border"
              />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={ring}
                strokeDashoffset={ring * (1 - progress)}
                className="text-rating"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-2xl font-semibold text-text">
              {average.toFixed(1)}
            </span>
          </div>

          <div>
            <StarRating value={average} size={16} />
            <p className="mt-2 text-sm font-regular text-text-secondary">
              {t('reviews.fromCount', { count: totalLabel })}
            </p>
            <p className="sr-only">
              {t('reviews.fromCount', { count: totalCount })}
            </p>
          </div>
        </div>

        <div className="w-full max-w-md space-y-2.5">
          {distribution.map((row) => {
            const width = totalCount ? (row.count / maxCount) * 100 : 0;
            return (
              <div key={row.stars} className="flex items-center gap-3 text-sm">
                <span className="inline-flex w-10 items-center gap-1 font-medium text-text">
                  {row.stars.toFixed(1)}
                  <StarIcon width={12} height={12} className="text-rating" />
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-bg-soft">
                  <div
                    className="h-full rounded-full bg-black"
                    style={{ width: `${width}%` }}
                  />
                </div>
                <span className="w-10 text-end font-regular text-text-secondary">
                  {row.count}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
