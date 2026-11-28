import { Footer, Header, PromoBanner } from 'components/layout';
import { CartDrawer } from 'components/cart';
import {
  AddToCartButton,
  ProductActions,
  ProductDescription,
  ProductGallery,
  ProductInfo,
  ProductPrice,
  QuantitySelector,
  VariationSelector,
} from 'components/product';
import { PopularProducts, RelatedProducts } from 'components/related';
import { ReviewsSection } from 'components/reviews';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

export function ProductPage() {
  const { locale, dir } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col bg-bg text-text" data-locale={locale} data-dir={dir}>
      <PromoBanner />
      <Header />

      <main className="mx-auto w-full max-w-container flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <section className="grid gap-8 lg:grid-cols-2">
          <ProductGallery />
          <div className="flex flex-col gap-4">
            <ProductInfo />
            <ProductPrice />
            <ProductDescription />
            <VariationSelector />
            <QuantitySelector />
            <ProductActions />
            <AddToCartButton />
          </div>
        </section>

        <RelatedProducts />
        <ReviewsSection />
        <PopularProducts />
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
