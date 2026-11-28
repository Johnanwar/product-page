import { Footer, Header, PromoBanner } from 'components/layout';
import { AppLink } from 'components/ui/AppLink';
import { Button } from 'components/ui/Button';
import { useMoney } from 'features/currency/hooks/useMoney';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import {
  selectWishlistCount,
  useWishlistStore,
} from 'features/wishlist/store/wishlistStore';

export function WishlistPage() {
  const { t, locale, dir } = useTranslation();
  const { format } = useMoney();
  const items = useWishlistStore((state) => state.items);
  const count = useWishlistStore(selectWishlistCount);
  const removeItem = useWishlistStore((state) => state.removeItem);
  const clear = useWishlistStore((state) => state.clear);

  return (
    <div
      className="flex min-h-screen flex-col bg-bg text-text"
      data-locale={locale}
      data-dir={dir}
    >
      <PromoBanner />
      <Header />

      <main className="mx-auto w-full max-w-container flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h1 className="text-2xl font-semibold text-text">
            {t('common.wishlist')}
            {count > 0 ? ` (${count})` : ''}
          </h1>
          {count > 0 && (
            <button
              type="button"
              className="text-sm text-text-secondary underline underline-offset-2"
              onClick={clear}
            >
              {t('product.clearWishlist')}
            </button>
          )}
        </div>

        {count === 0 ? (
          <div className="rounded-lg border border-dashed border-border px-6 py-16 text-center">
            <p className="mb-4 text-sm text-text-secondary">
              {t('product.wishlistEmpty')}
            </p>
            <AppLink to="/" className="no-underline">
              <Button variant="secondary">{t('cart.emptyCta')}</Button>
            </AppLink>
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <li
                key={item.productId}
                className="flex gap-4 border-b border-dashed border-border pb-4"
              >
                <AppLink
                  to={`/products/${item.slug}`}
                  className="h-28 w-20 shrink-0 overflow-hidden rounded-md bg-bg-muted no-underline"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </AppLink>
                <div className="min-w-0 flex-1">
                  <AppLink
                    to={`/products/${item.slug}`}
                    className="text-sm font-semibold text-text no-underline hover:opacity-70"
                  >
                    {item.name}
                  </AppLink>
                  <p className="mt-1 text-sm font-medium text-text">
                    {format(item.unitPrice)}
                  </p>
                  <button
                    type="button"
                    className="mt-3 text-xs text-text-muted underline underline-offset-2"
                    onClick={() => removeItem(item.productId)}
                  >
                    {t('cart.remove')}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>

      <Footer />
    </div>
  );
}
