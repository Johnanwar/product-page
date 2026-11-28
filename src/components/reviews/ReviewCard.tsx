import { useState } from 'react';
import { StarRating } from 'components/reviews/StarRating';
import { ThumbDownIcon, ThumbUpIcon } from 'components/ui/icons';
import { ProductReviewItem } from 'features/product/data/reviewsData';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { cn } from 'lib/cn';

interface ReviewCardProps {
  review: ProductReviewItem;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const { t } = useTranslation();
  const [vote, setVote] = useState<'up' | 'down' | null>(null);
  const [count, setCount] = useState(review.helpfulCount);

  const onHelpful = () => {
    if (vote === 'up') {
      setVote(null);
      setCount((prev) => prev - 1);
      return;
    }
    setCount((prev) => prev + (vote === 'down' ? 0 : 1));
    setVote('up');
  };

  const onUnhelpful = () => {
    if (vote === 'down') {
      setVote(null);
      return;
    }
    if (vote === 'up') setCount((prev) => prev - 1);
    setVote('down');
  };

  return (
    <article className="border-b border-dashed border-border py-5 last:border-b-0">
      <div className="flex items-start justify-between gap-3">
        <StarRating value={review.rating} size={14} />
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onHelpful}
            aria-label={t('reviews.helpful')}
            aria-pressed={vote === 'up'}
            className={cn(
              'inline-flex h-9 items-center gap-1.5 rounded-md border px-2.5 text-sm transition',
              vote === 'up'
                ? 'border-black bg-bg-soft text-text'
                : 'border-border text-text-secondary hover:border-black/40'
            )}
          >
            <ThumbUpIcon />
            <span className="font-medium tabular-nums">{count}</span>
          </button>
          <button
            type="button"
            onClick={onUnhelpful}
            aria-label={t('reviews.notHelpful')}
            aria-pressed={vote === 'down'}
            className={cn(
              'inline-flex h-9 w-9 items-center justify-center rounded-md border transition',
              vote === 'down'
                ? 'border-black bg-bg-soft text-text'
                : 'border-border text-text-secondary hover:border-black/40'
            )}
          >
            <ThumbDownIcon />
          </button>
        </div>
      </div>

      <h4 className="mt-3 text-base font-semibold text-text">{review.title}</h4>
      <p className="mt-1 text-sm font-regular text-text-secondary">
        {review.dateLabel}
      </p>

      <div className="mt-3 flex items-center gap-2">
        <img
          src={review.avatar}
          alt=""
          className="h-8 w-8 rounded-full bg-bg-soft object-cover"
          loading="lazy"
        />
        <span className="text-sm font-medium text-text">{review.userName}</span>
      </div>
    </article>
  );
}
