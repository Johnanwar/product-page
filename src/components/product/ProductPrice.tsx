import { StarIcon } from 'components/ui/icons';
import { useMoney } from 'features/currency/hooks/useMoney';
import { ResolvedPrice } from 'features/product/utils/price';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

interface ProductPriceProps {
  price: ResolvedPrice;
  soldCount?: number | null;
  rating?: number | null;
}

export function ProductPrice({ price, soldCount, rating }: ProductPriceProps) {
  const { format } = useMoney();
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <div className="flex items-baseline gap-3">
        {price.onSale && price.sale != null && (
          <span className="text-base font-regular text-text-secondary line-through">
            {format(price.regular)}
          </span>
        )}
        <span className="text-xl font-semibold text-text sm:text-2xl">
          {format(price.payable)}
        </span>
      </div>

      {typeof soldCount === 'number' && soldCount > 0 && (
        <>
          <span className="text-sm font-regular text-text-secondary">
            {t('product.sold', { count: soldCount.toLocaleString() })}
          </span>
          {typeof rating === 'number' && (
            <span className="text-text-muted" aria-hidden>
              ·
            </span>
          )}
        </>
      )}

      {typeof rating === 'number' && (
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-text">
          <StarIcon className="text-rating" />
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
