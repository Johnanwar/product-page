import { AppLink } from 'components/ui/AppLink';
import { ProductCard } from 'components/related/ProductCard';
import { Skeleton } from 'components/ui/Skeleton';
import { RELATED_PRODUCTS } from 'features/product/data/relatedProducts';
import { usePopularProducts } from 'features/product/hooks/usePopularProducts';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

export function PopularProducts() {
  const { t } = useTranslation();
  const { data, isPending } = usePopularProducts();
  const products = data?.length ? data : RELATED_PRODUCTS;

  return (
    <section className="mt-12 border-t border-dashed border-border py-10 sm:mt-16 sm:py-12">
      <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
        <h2 className="text-xl font-semibold text-text sm:text-2xl">
          {t('related.popularTitle')}
        </h2>
        <AppLink
          to="/collections/popular"
          className="shrink-0 text-sm font-regular text-text underline underline-offset-2"
        >
          {t('common.viewAll')}
        </AppLink>
      </div>

      {isPending && !data ? (
        <div className="flex gap-4 overflow-x-auto pb-1 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible lg:grid-cols-5 lg:gap-6">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={`popular-skel-${index}`} className="min-w-[9.5rem] flex-1 sm:min-w-0">
              <Skeleton className="mb-3 aspect-[3/4] w-full rounded-lg" />
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="mt-2 h-4 w-1/3" />
            </div>
          ))}
        </div>
      ) : (
        <div
          className="flex gap-4 overflow-x-auto pb-1 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible lg:grid-cols-5 lg:gap-6"
          aria-busy={isPending}
        >
          {products.map((product) => (
            <ProductCard
              key={`popular-${product.id}`}
              product={product}
            />
          ))}
        </div>
      )}
    </section>
  );
}
