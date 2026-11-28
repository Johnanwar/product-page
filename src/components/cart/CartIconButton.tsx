import { useEffect, useState } from 'react';
import { BagIcon } from 'components/ui/icons';
import {
  selectCartItemCount,
  useCartStore,
} from 'features/cart/store/cartStore';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { cn } from 'lib/cn';

interface CartIconButtonProps {
  className?: string;
}

export function CartIconButton({ className }: CartIconButtonProps) {
  const { t } = useTranslation();
  const count = useCartStore(selectCartItemCount);
  const openCart = useCartStore((state) => state.openCart);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return (
    <button
      type="button"
      onClick={openCart}
      className={cn(
        'relative inline-flex items-center justify-center text-text',
        className
      )}
      aria-label={t('common.cart')}
    >
      <BagIcon />
      {hydrated && count > 0 && (
        <span className="absolute -end-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-badge px-1 text-[0.625rem] font-semibold leading-none text-text-inverse">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </button>
  );
}
