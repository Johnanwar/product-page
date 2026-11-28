import { CartItem as CartItemType } from 'features/cart/types';
import { useCartStore } from 'features/cart/store/cartStore';
import { useMoney } from 'features/currency/hooks/useMoney';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { useSpinButtonKeys } from 'hooks/useSpinButtonKeys';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { t } = useTranslation();
  const { format } = useMoney();
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const variationLabel = Object.values(item.selectedVariations).join(' / ');
  const min = 1;
  const max =
    typeof item.maxQuantity === 'number' ? item.maxQuantity : 99;

  const setQuantity = (next: number) => {
    updateQuantity(item.lineId, next);
  };

  const onSpinKeyDown = useSpinButtonKeys({
    value: item.quantity,
    min,
    max,
    onChange: setQuantity,
  });

  return (
    <article className="flex gap-3 border-b border-dashed border-border py-4 last:border-b-0">
      <div className="h-20 w-16 shrink-0 overflow-hidden rounded-md bg-bg-muted">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-text">{item.name}</h3>
            {variationLabel && (
              <p className="mt-0.5 text-xs font-regular text-text-secondary">
                {variationLabel}
              </p>
            )}
          </div>
          <p className="shrink-0 text-sm font-semibold text-text">
            {format(item.unitPrice * item.quantity)}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <div
            className="inline-flex items-center overflow-hidden rounded-md border border-border"
            role="group"
            aria-label={`${t('cart.quantity')}: ${item.name}`}
          >
            <button
              type="button"
              className="flex h-8 w-8 items-center justify-center text-sm disabled:opacity-40"
              aria-label={t('cart.decrease')}
              disabled={item.quantity <= min}
              onClick={() => setQuantity(item.quantity - 1)}
            >
              −
            </button>
            <span
              role="spinbutton"
              tabIndex={0}
              aria-valuemin={min}
              aria-valuemax={max}
              aria-valuenow={item.quantity}
              aria-label={t('cart.quantity')}
              className="min-w-8 text-center text-sm font-medium tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-black/20"
              onKeyDown={onSpinKeyDown}
            >
              {item.quantity}
            </span>
            <button
              type="button"
              className="flex h-8 w-8 items-center justify-center text-sm disabled:opacity-40"
              aria-label={t('cart.increase')}
              disabled={item.quantity >= max}
              onClick={() => setQuantity(item.quantity + 1)}
            >
              +
            </button>
          </div>

          <button
            type="button"
            className="text-xs font-regular text-text-muted underline underline-offset-2"
            onClick={() => removeItem(item.lineId)}
          >
            {t('cart.remove')}
          </button>
        </div>
      </div>
    </article>
  );
}
