import { ReactNode, useState } from 'react';
import { Checkbox } from 'components/ui/Checkbox';
import { ChevronUpIcon, StarIcon } from 'components/ui/icons';
import {
  REVIEW_TOPICS,
  ReviewTopic,
} from 'features/product/data/reviewsData';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { cn } from 'lib/cn';

interface ReviewsFilterProps {
  selectedRatings: number[];
  selectedTopics: ReviewTopic[];
  onToggleRating: (rating: number) => void;
  onToggleTopic: (topic: ReviewTopic) => void;
}

export function ReviewsFilter({
  selectedRatings,
  selectedTopics,
  onToggleRating,
  onToggleTopic,
}: ReviewsFilterProps) {
  const { t } = useTranslation();
  const [ratingOpen, setRatingOpen] = useState(true);
  const [topicsOpen, setTopicsOpen] = useState(true);

  return (
    <aside className="rounded-lg border border-dashed border-border p-4 sm:p-5">
      <h3 className="text-base font-semibold text-text">
        {t('reviews.filterTitle')}
      </h3>

      <div className="my-4 border-t border-dashed border-border" />

      <FilterAccordion
        title={t('reviews.rating')}
        open={ratingOpen}
        onToggle={() => setRatingOpen((prev) => !prev)}
      >
        <div className="space-y-2.5 flex flex-col">
          {[5, 4, 3, 2, 1].map((rating) => (
            <Checkbox
              key={rating}
              id={`rating-${rating}`}
              checked={selectedRatings.includes(rating)}
              onChange={() => onToggleRating(rating)}
              label={
                <span className="inline-flex items-center gap-1.5 text-text-secondary">
                  <StarIcon width={14} height={14} className="text-rating" />
                  <span className="font-semibold">{rating}</span>
                </span>
              }
            />
          ))}
        </div>
      </FilterAccordion>

      <div className="my-4 border-t border-dashed border-border" />

      <FilterAccordion
        title={t('reviews.topics')}
        open={topicsOpen}
        onToggle={() => setTopicsOpen((prev) => !prev)}
      >
        <div className="space-y-2.5">
          {REVIEW_TOPICS.map((topic) => (
            <Checkbox
              key={topic}
              id={`topic-${topic}`}
              checked={selectedTopics.includes(topic)}
              onChange={() => onToggleTopic(topic)}
              label={
                <span className="font-semibold text-text-secondary">
                  {t(`reviews.topicsList.${topic}`)}
                </span>
              }
            />
          ))}
        </div>
      </FilterAccordion>
    </aside>
  );
}

function FilterAccordion({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        className="mb-3 flex w-full items-center justify-between text-base font-semibold text-text"
        aria-expanded={open}
      >
        {title}
        <ChevronUpIcon
          className={cn('transition', !open && 'rotate-180')}
          width={16}
          height={16}
        />
      </button>
      {open && children}
    </div>
  );
}
