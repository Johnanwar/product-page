import { Button } from 'components/ui/Button';
import { AppLink } from 'components/ui/AppLink';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

interface ProductActionsProps {
  canAddToCart: boolean;
  onAddToCart: () => void;
  onCheckout: () => void;
  validationMessage?: string | null;
}

export function ProductActions({
  canAddToCart,
  onAddToCart,
  onCheckout,
  validationMessage,
}: ProductActionsProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div className="flex gap-3">
        <Button
          variant="primary"
          className="min-w-0 flex-[1.65] text-base font-semibold"
          disabled={!canAddToCart}
          onClick={onAddToCart}
        >
          {t('product.addToCart')}
        </Button>
        <Button
          variant="secondary"
          className="min-w-0 flex-1 border-border text-base font-medium"
          disabled={!canAddToCart}
          onClick={onCheckout}
        >
          {t('product.checkoutNow')}
        </Button>
      </div>

      {validationMessage && (
        <p className="text-sm font-regular text-text-secondary" role="status">
          {validationMessage}
        </p>
      )}

      <AppLink
        to="/delivery-terms"
        className="inline-block text-sm font-regular text-text-muted underline underline-offset-2"
      >
        {t('product.deliveryTerms')}
      </AppLink>
    </div>
  );
}
