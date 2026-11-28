import { AppLink } from 'components/ui/AppLink';
import { ProductCard } from 'components/related/ProductCard';
import { RELATED_PRODUCTS } from 'features/product/data/relatedProducts';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

export function PopularProducts() {
  const { t } = useTranslation();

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

      <div className="flex gap-4 overflow-x-auto pb-1 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible lg:grid-cols-5 lg:gap-6">
        {RELATED_PRODUCTS.map((product) => (
          <ProductCard
            key={`popular-${product.id}`}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}
