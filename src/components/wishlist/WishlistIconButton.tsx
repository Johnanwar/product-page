import { useEffect, useState } from 'react';
import { AppLink } from 'components/ui/AppLink';
import { HeartIcon } from 'components/ui/icons';
import {
  selectWishlistCount,
  useWishlistStore,
} from 'features/wishlist/store/wishlistStore';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { cn } from 'lib/cn';

interface WishlistIconButtonProps {
  className?: string;
}

export function WishlistIconButton({ className }: WishlistIconButtonProps) {
  const { t } = useTranslation();
  const count = useWishlistStore(selectWishlistCount);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return (
    <AppLink
      to="/wishlist"
      className={cn(
        'relative inline-flex items-center justify-center text-text no-underline',
        className
      )}
      aria-label={t('common.wishlist')}
    >
      <HeartIcon />
      {hydrated && count > 0 && (
        <span className="absolute -end-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-badge px-1 text-[0.625rem] font-semibold leading-none text-text-inverse">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </AppLink>
  );
}
