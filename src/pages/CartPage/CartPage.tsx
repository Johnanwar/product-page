import { Footer, Header, PromoBanner } from 'components/layout';
import { CartEmpty } from 'components/cart/CartEmpty';
import { CartItem } from 'components/cart/CartItem';
import { CartSummary } from 'components/cart/CartSummary';
import {
  selectCartItemCount,
  useCartStore,
} from 'features/cart/store/cartStore';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

export function CartPage() {
  const { t, locale, dir } = useTranslation();
  const items = useCartStore((state) => state.items);
  const count = useCartStore(selectCartItemCount);
  const clearCart = useCartStore((state) => state.clearCart);
  const isEmpty = items.length === 0;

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
            {t('cart.title')}
            {count > 0 ? ` (${count})` : ''}
          </h1>
          {!isEmpty && (
            <button
              type="button"
              className="text-sm text-text-secondary underline underline-offset-2"
              onClick={clearCart}
            >
              {t('cart.clearAll')}
            </button>
          )}
        </div>

        {isEmpty ? (
          <CartEmpty />
        ) : (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
            <div className="min-w-0">
              {items.map((item) => (
                <CartItem key={item.lineId} item={item} />
              ))}
            </div>
            <div className="rounded-lg border border-dashed border-border p-4 sm:p-5">
              <CartSummary />
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
