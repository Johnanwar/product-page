import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { useCartStore } from 'features/cart/store/cartStore';
import { Button } from 'components/ui/Button';

export function CartEmpty() {
  const { t } = useTranslation();
  const closeCart = useCartStore((state) => state.closeCart);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-16 text-center">
      <p className="text-sm font-regular text-text-secondary">{t('cart.empty')}</p>
      <Button variant="secondary" onClick={closeCart}>
        {t('cart.emptyCta')}
      </Button>
    </div>
  );
}
