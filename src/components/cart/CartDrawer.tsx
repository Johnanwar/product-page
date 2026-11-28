import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react';
import { CartEmpty } from 'components/cart/CartEmpty';
import { CartItem } from 'components/cart/CartItem';
import { CartSummary } from 'components/cart/CartSummary';
import { CloseIcon } from 'components/ui/icons';
import {
  selectCartItemCount,
  useCartStore,
} from 'features/cart/store/cartStore';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

export function CartDrawer() {
  const { t } = useTranslation();
  const isOpen = useCartStore((state) => state.isOpen);
  const closeCart = useCartStore((state) => state.closeCart);
  const items = useCartStore((state) => state.items);
  const count = useCartStore(selectCartItemCount);
  const isEmpty = items.length === 0;

  return (
    <Dialog open={isOpen} onClose={closeCart} className="relative z-50">
      <DialogBackdrop className="fixed inset-0 bg-black/30 transition data-[closed]:opacity-0" />

      <div className="fixed inset-0 flex justify-end">
        <DialogPanel className="flex h-full w-full max-w-md flex-col bg-surface shadow-xl transition data-[closed]:translate-x-full rtl:data-[closed]:-translate-x-full">
          <div className="flex items-center justify-between border-b border-dashed border-border px-4 py-4 sm:px-5">
            <DialogTitle
              className="text-base font-semibold text-text"
              aria-live="polite"
              aria-atomic="true"
            >
              {t('cart.title')}
              {count > 0 ? ` (${count})` : ''}
            </DialogTitle>
            <button
              type="button"
              onClick={closeCart}
              className="flex h-9 w-9 items-center justify-center rounded-md text-text hover:bg-bg-subtle"
              aria-label={t('common.closeMenu')}
            >
              <CloseIcon width={18} height={18} />
            </button>
          </div>

          {isEmpty ? (
            <CartEmpty />
          ) : (
            <>
              <div className="flex-1 overflow-y-auto px-4 sm:px-5">
                {items.map((item) => (
                  <CartItem key={item.lineId} item={item} />
                ))}
              </div>
              <div className="px-4 pb-5 sm:px-5">
                <CartSummary />
              </div>
            </>
          )}
        </DialogPanel>
      </div>
    </Dialog>
  );
}
