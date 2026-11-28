import { AppLink } from 'components/ui/AppLink';
import { Button } from 'components/ui/Button';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

export function CartEmpty() {
  const { t } = useTranslation();

  return (
    <div className="rounded-lg border border-dashed border-border px-6 py-16 text-center">
      <p className="mb-4 text-sm text-text-secondary">{t('cart.empty')}</p>
      <AppLink to="/" className="no-underline">
        <Button variant="secondary">{t('cart.emptyCta')}</Button>
      </AppLink>
    </div>
  );
}
