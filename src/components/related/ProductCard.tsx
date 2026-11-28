import { AppLink } from 'components/ui/AppLink';
import { StarIcon } from 'components/ui/icons';
import { useMoney } from 'features/currency/hooks/useMoney';
import { RelatedProductItem } from 'features/product/data/relatedProducts';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

interface ProductCardProps {
  product: RelatedProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const { format } = useMoney();
  const { t } = useTranslation();

  return (
    <AppLink
      to={`/products/${product.slug}`}
      className="group flex min-w-[9.5rem] flex-1 flex-col no-underline sm:min-w-0"
    >
      <div className="mb-3 overflow-hidden rounded-lg bg-[#F3F3F3] aspect-[3/4]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <h3 className="text-lg font-semibold text-text">{product.brand}</h3>
      <p className="mt-1 text-xl font-semibold text-text">{format(product.price)}</p>
      <p className="mt-1 line-clamp-2 text-sm font-regular text-text-secondary">
        {product.name}
      </p>

      <div className="mt-2 flex flex-wrap items-center gap-1.5 text-sm text-text">
        <span className="inline-flex items-center gap-1 font-regular">
          <StarIcon className="text-rating" width={14} height={14} />
          {product.rating.toFixed(1)}
        </span>
        <span className="text-text-muted" aria-hidden>
          ·
        </span>
        <span className="font-regular text-text-secondary">
          {t('product.sold', { count: product.soldCount.toLocaleString() })}
        </span>
      </div>
    </AppLink>
  );
}
