import { useTranslation } from 'features/i18n/hooks/useTranslation';

interface QuantitySelectorProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  hidden?: boolean;
}

export function QuantitySelector({
  value,
  min = 1,
  max = 99,
  onChange,
  hidden,
}: QuantitySelectorProps) {
  const { t } = useTranslation();
  if (hidden) return null;

  return (
    <div className="flex items-center gap-4">
      <span className="text-sm font-semibold text-text">{t('cart.quantity')}</span>
      <div className="inline-flex items-center overflow-hidden rounded-md border border-border">
        <button
          type="button"
          aria-label={t('cart.decrease')}
          className="h-10 w-10 text-lg font-medium disabled:opacity-40"
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          −
        </button>
        <span className="min-w-10 text-center text-sm font-medium tabular-nums">
          {value}
        </span>
        <button
          type="button"
          aria-label={t('cart.increase')}
          className="h-10 w-10 text-lg font-medium disabled:opacity-40"
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          +
        </button>
      </div>
    </div>
  );
}
