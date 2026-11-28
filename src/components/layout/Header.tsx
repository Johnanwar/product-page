import { useEffect } from 'react';
import { BrandLogo } from 'components/layout/BrandLogo';
import { CartIconButton } from 'components/cart/CartIconButton';
import { WishlistIconButton } from 'components/wishlist/WishlistIconButton';
import { AppLink } from 'components/ui/AppLink';
import {
  CloseIcon,
  ChevronDownIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from 'components/ui/icons';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { useUiStore } from 'features/ui/store/uiStore';
import { cn } from 'lib/cn';

export function Header() {
  const { t } = useTranslation();
  const isMobileMenuOpen = useUiStore((state) => state.isMobileMenuOpen);
  const toggleMobileMenu = useUiStore((state) => state.toggleMobileMenu);
  const closeMobileMenu = useUiStore((state) => state.closeMobileMenu);

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMobileMenu();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen, closeMobileMenu]);

  return (
    <header className="border-b border-dashed border-border bg-surface">
      <div className="mx-auto flex max-w-container items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop actions */}
        <nav
          className="hidden items-center gap-6 md:flex lg:gap-7"
          aria-label="Primary"
        >
          <button
            type="button"
            className="text-text"
            aria-label={t('common.search')}
          >
            <SearchIcon />
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-text"
          >
            {t('common.categories')}
            <ChevronDownIcon className="opacity-70" />
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-text"
          >
            <UserIcon width={20} height={20} />
            {t('common.signIn')}
          </button>

          <WishlistIconButton />
          <CartIconButton />
        </nav>

        {/* Mobile actions */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            className="text-text"
            aria-label={t('common.search')}
          >
            <SearchIcon />
          </button>
          <WishlistIconButton />
          <CartIconButton />
          <button
            type="button"
            className="text-text"
            aria-label={t('common.menu')}
            aria-expanded={isMobileMenuOpen}
            onClick={toggleMobileMenu}
          >
            {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          'md:hidden',
          isMobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        )}
      >
        <button
          type="button"
          className={cn(
            'fixed inset-0 z-40 bg-black/30 transition-opacity',
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
          )}
          aria-label={t('common.closeMenu')}
          onClick={closeMobileMenu}
        />
        <div
          className={cn(
            'fixed inset-y-0 end-0 z-50 flex w-[min(20rem,88vw)] flex-col bg-surface shadow-lg transition-transform duration-300',
            isMobileMenuOpen
              ? 'translate-x-0'
              : 'translate-x-full rtl:-translate-x-full'
          )}
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-4">
            <BrandLogo />
            <button
              type="button"
              onClick={closeMobileMenu}
              aria-label={t('common.closeMenu')}
            >
              <CloseIcon />
            </button>
          </div>
          <nav className="flex flex-col gap-1 px-2 py-3" aria-label="Mobile">
            <MobileLink label={t('common.categories')} onClick={closeMobileMenu} />
            <MobileLink label={t('common.signIn')} onClick={closeMobileMenu} />
            <MobileLink
              label={t('common.wishlist')}
              to="/wishlist"
              onClick={closeMobileMenu}
            />
            <MobileLink
              label={t('common.cart')}
              to="/cart"
              onClick={closeMobileMenu}
            />
          </nav>
        </div>
      </div>
    </header>
  );
}

function MobileLink({
  label,
  to,
  onClick,
}: {
  label: string;
  to?: string;
  onClick: () => void;
}) {
  const className =
    'rounded-md px-3 py-3 text-start text-sm font-medium text-text hover:bg-bg-subtle';

  if (to) {
    return (
      <AppLink to={to} onClick={onClick} className={`${className} block no-underline`}>
        {label}
      </AppLink>
    );
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      {label}
    </button>
  );
}
