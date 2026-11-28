import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Footer, Header, PromoBanner } from 'components/layout';
import { CartDrawer } from 'components/cart';
import { ProductDetailsSection } from 'components/product/ProductDetailsSection';
import { PopularProducts, RelatedProducts } from 'components/related';
import { ReviewsSection } from 'components/reviews';
import { PRODUCT_SLUG } from 'constants/env';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

export function ProductPage() {
  const { locale, dir } = useTranslation();
  const { productSlug } = useParams<{ productSlug?: string }>();
  const activeSlug = productSlug ?? PRODUCT_SLUG;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSlug]);

  return (
    <div
      className="flex min-h-screen flex-col bg-bg text-text"
      data-locale={locale}
      data-dir={dir}
    >
      <PromoBanner />
      <Header />

      <main className="mx-auto w-full max-w-container flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <ProductDetailsSection key={activeSlug} />
        <RelatedProducts />
        <ReviewsSection />
        <PopularProducts />
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
