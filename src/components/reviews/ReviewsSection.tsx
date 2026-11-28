import { useMemo, useState } from 'react';
import { ReviewCard } from 'components/reviews/ReviewCard';
import { ReviewPagination } from 'components/reviews/ReviewPagination';
import { ReviewTabs } from 'components/reviews/ReviewTabs';
import { ReviewsFilter } from 'components/reviews/ReviewsFilter';
import { ReviewsSummary } from 'components/reviews/ReviewsSummary';
import {
  PRODUCT_REVIEWS,
  REVIEWS_PER_PAGE,
  ReviewTab,
  ReviewTopic,
} from 'features/product/data/reviewsData';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

export function ReviewsSection() {
  const { t } = useTranslation();
  const [tab, setTab] = useState<ReviewTab>('all');
  const [page, setPage] = useState(1);
  const [selectedRatings, setSelectedRatings] = useState<number[]>([]);
  const [selectedTopics, setSelectedTopics] = useState<ReviewTopic[]>([]);

  const filtered = useMemo(() => {
    return PRODUCT_REVIEWS.filter((review) => {
      if (tab === 'media' && !review.hasMedia) return false;
      if (tab === 'description' && !review.hasDescription) return false;
      if (
        selectedRatings.length > 0 &&
        !selectedRatings.includes(review.rating)
      ) {
        return false;
      }
      if (
        selectedTopics.length > 0 &&
        !selectedTopics.some((topic) => review.topics.includes(topic))
      ) {
        return false;
      }
      return true;
    });
  }, [tab, selectedRatings, selectedTopics]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / REVIEWS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * REVIEWS_PER_PAGE,
    currentPage * REVIEWS_PER_PAGE
  );

  const toggleRating = (rating: number) => {
    setPage(1);
    setSelectedRatings((prev) =>
      prev.includes(rating)
        ? prev.filter((item) => item !== rating)
        : [...prev, rating]
    );
  };

  const toggleTopic = (topic: ReviewTopic) => {
    setPage(1);
    setSelectedTopics((prev) =>
      prev.includes(topic)
        ? prev.filter((item) => item !== topic)
        : [...prev, topic]
    );
  };

  return (
    <section className="mt-12 sm:mt-16">
      <h2 className="mb-6 text-xl font-semibold text-text sm:mb-8 sm:text-2xl">
        {t('reviews.title')}
      </h2>

      <ReviewsSummary />

      <div className="mt-8 grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-8">
        <ReviewsFilter
          selectedRatings={selectedRatings}
          selectedTopics={selectedTopics}
          onToggleRating={toggleRating}
          onToggleTopic={toggleTopic}
        />

        <div>
          <div className="mb-4 flex flex-col gap-4 sm:mb-5 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-lg font-semibold text-text">
              {t('reviews.listsTitle')}
            </h3>
            <ReviewTabs
              value={tab}
              onChange={(next) => {
                setTab(next);
                setPage(1);
              }}
            />
          </div>

          {pageItems.length === 0 ? (
            <p className="py-10 text-sm text-text-secondary">
              {t('reviews.noReviews')}
            </p>
          ) : (
            <div>
              {pageItems.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          )}

          <ReviewPagination
            page={currentPage}
            totalPages={totalPages}
            onChange={setPage}
          />
        </div>
      </div>
    </section>
  );
}
