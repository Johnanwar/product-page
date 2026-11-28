import { Product, ProductVariation } from 'features/product/types';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { AppLink } from 'components/ui/AppLink';
import { cn } from 'lib/cn';

interface VariationSelectorProps {
  product: Product;
  selected: Record<string, string>;
  onSelect: (name: string, value: string) => void;
  isOptionAvailable: (name: string, value: string) => boolean;
}

export function VariationSelector({
  product,
  selected,
  onSelect,
  isOptionAvailable,
}: VariationSelectorProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      {product.variations.map((variation) => (
        <VariationGroup
          key={variation.id}
          variation={variation}
          selectedValue={selected[variation.name]}
          onSelect={onSelect}
          isOptionAvailable={isOptionAvailable}
          sizeChartLabel={
            variation.name.toLowerCase() === 'size'
              ? t('product.viewSizeChart')
              : undefined
          }
          labelFallback={
            variation.name.toLowerCase() === 'color'
              ? t('product.color')
              : variation.name.toLowerCase() === 'size'
                ? t('product.size')
                : variation.name
          }
        />
      ))}
    </div>
  );
}

function VariationGroup({
  variation,
  selectedValue,
  onSelect,
  isOptionAvailable,
  sizeChartLabel,
  labelFallback,
}: {
  variation: ProductVariation;
  selectedValue?: string;
  onSelect: (name: string, value: string) => void;
  isOptionAvailable: (name: string, value: string) => boolean;
  sizeChartLabel?: string;
  labelFallback: string;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xl font-semibold text-text">
        <span className="ms-1 font-medium text-text-muted">{formatLabel(labelFallback)}</span> :
          {selectedValue && (
            <span className="ms-1  font-bold">{formatLabel(selectedValue)}</span>
          )}
        </p>
        {sizeChartLabel && (
          <AppLink
            to="/size-chart"
            className="text-sm font-regular text-text-secondary underline underline-offset-2"
          >
            {sizeChartLabel}
          </AppLink>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        {variation.props.map((prop) => {
          const available = isOptionAvailable(variation.name, prop.name);
          const selected = selectedValue === prop.name;
          const isColor = variation.type === 'color' && Boolean(prop.value);
          const isImage = variation.type === 'image' && Boolean(prop.value);

          if (isColor) {
            return (
              <button
                key={prop.id}
                type="button"
                disabled={!available}
                aria-pressed={selected}
                aria-label={prop.name}
                onClick={() => onSelect(variation.name, prop.name)}
                className={cn(
                  'h-11 w-30 rounded-md border p-1 transition sm:h-12 sm:w-28',
                  selected ? 'border-black' : 'border-transparent',
                  !available && 'cursor-not-allowed opacity-40'
                )}
              >
                <span
                  className="block h-full w-full rounded-sm border border-border"
                  style={{ backgroundColor: prop.value }}
                />
              </button>
            );
          }

          if (isImage) {
            return (
              <button
                key={prop.id}
                type="button"
                disabled={!available}
                aria-pressed={selected}
                aria-label={prop.name}
                onClick={() => onSelect(variation.name, prop.name)}
                className={cn(
                  'h-11 w-24 rounded-md border p-1 transition sm:h-12 sm:w-28',
                  selected ? 'border-black' : 'border-transparent',
                  !available && 'cursor-not-allowed opacity-40'
                )}
              >
                <span className="block h-full w-full overflow-hidden rounded-sm border border-border">
                  <img
                    src={prop.value}
                    alt={prop.name}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </span>
              </button>
            );
          }

          return (
            <button
              key={prop.id}
              type="button"
              disabled={!available}
              aria-pressed={selected}
              onClick={() => onSelect(variation.name, prop.name)}
              className={cn(
                'min-w-20 rounded-md border px-6 py-2.5 text-md font-semibold transition sm:min-w-20',
                selected
                  ? 'border-black bg-bg-soft text-text'
                  : 'border-border bg-surface text-text hover:border-black/40',
                !available && 'cursor-not-allowed opacity-40 line-through'
              )}
            >
              {prop.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function formatLabel(value: string) {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}
