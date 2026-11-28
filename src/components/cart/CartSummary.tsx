import {
  selectCartSubtotal,
  useCartStore,
} from 'features/cart/store/cartStore';
import { useMoney } from 'features/currency/hooks/useMoney';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

export function CartSummary() {
  const { t } = useTranslation();
  const { format } = useMoney();
  const subtotal = useCartStore(selectCartSubtotal);

  return (
    <div className="border-t border-dashed border-border pt-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-text">{t('cart.subtotal')}</span>
        <span className="text-base font-semibold text-text">{format(subtotal)}</span>
      </div>
    </div>
  );
}
