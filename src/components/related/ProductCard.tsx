import { MouseEvent } from 'react';
import { AppLink } from 'components/ui/AppLink';
import { HeartIcon, StarIcon } from 'components/ui/icons';
import { useMoney } from 'features/currency/hooks/useMoney';
import { RelatedProductItem } from 'features/product/data/relatedProducts';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { useWishlistStore } from 'features/wishlist/store/wishlistStore';
import { cn } from 'lib/cn';

interface ProductCardProps {
  product: RelatedProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const { format } = useMoney();
  const { t } = useTranslation();
  const toggleWishlist = useWishlistStore((state) => state.toggleItem);
  const wishlistActive = useWishlistStore((state) =>
    state.items.some((item) => item.productId === product.id)
  );

  const handleWishlist = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    toggleWishlist({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      unitPrice: product.price,
    });
  };

  return (
    <article className="group flex min-w-[9.5rem] flex-1 flex-col sm:min-w-0">
      <div className="relative mb-3 overflow-hidden rounded-lg bg-bg-muted aspect-[3/4]">
        <AppLink
          to={`/products/${product.slug}`}
          className="absolute inset-0 block no-underline"
          aria-label={product.name}
        >
          <img
            src={product.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </AppLink>

        <button
          type="button"
          onClick={handleWishlist}
          aria-pressed={wishlistActive}
          aria-label={t('common.wishlist')}
          className={cn(
            'absolute end-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface/95 text-text shadow-sm backdrop-blur-sm transition duration-200',
            'opacity-100 md:opacity-0 md:pointer-events-none md:group-hover:pointer-events-auto md:group-hover:opacity-100',
            'focus-visible:pointer-events-auto focus-visible:opacity-100',
            wishlistActive && 'md:pointer-events-auto md:opacity-100'
          )}
        >
          <HeartIcon
            width={16}
            height={16}
            className={cn(wishlistActive && 'fill-current text-black')}
          />
        </button>
      </div>

      <AppLink
        to={`/products/${product.slug}`}
        className="flex flex-col no-underline"
      >
        <h3 className="text-lg font-semibold text-text">{product.brand}</h3>
        <p className="mt-1 text-xl font-semibold text-text">
          {format(product.price)}
        </p>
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
    </article>
  );
}
