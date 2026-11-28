import { ReviewTab } from 'features/product/data/reviewsData';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { cn } from 'lib/cn';

interface ReviewTabsProps {
  value: ReviewTab;
  onChange: (tab: ReviewTab) => void;
}

export function ReviewTabs({ value, onChange }: ReviewTabsProps) {
  const { t } = useTranslation();

  const tabs: Array<{ id: ReviewTab; label: string }> = [
    { id: 'all', label: t('reviews.all') },
    { id: 'media', label: t('reviews.withMedia') },
    { id: 'description', label: t('reviews.withDescription') },
  ];

  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label={t('reviews.listsTitle')}>
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={cn(
              'rounded-md border px-3 py-2 text-sm font-medium transition',
              active
                ? 'border-transparent bg-bg-soft text-text'
                : 'border-border bg-surface text-text-secondary hover:border-black/30'
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
