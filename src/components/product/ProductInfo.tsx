import { AppLink } from 'components/ui/AppLink';
import { Badge } from 'components/ui/Badge';
import { ProductCategory } from 'features/product/types';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { cn } from 'lib/cn';

interface ProductInfoProps {
  brand?: string;
  title: string;
  categories?: ProductCategory[];
  inStock?: boolean;
}

export function ProductInfo({
  brand,
  title,
  categories = [],
  inStock = true,
}: ProductInfoProps) {
  const { t } = useTranslation();
  const visibleCategories = categories.slice(0, 4);

  return (
    <div className="space-y-3">
      {brand && (
        <p className="text-sm font-regular text-text-secondary">{brand}</p>
      )}

      <h1 className="text-sm font-medium leading-tight text-text-heading lg:text-4xl lg:font-semibold">
        {title}
      </h1>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-0.5">
        {visibleCategories.length > 0 && (
          <ul className="flex flex-wrap items-center gap-2">
            {visibleCategories.map((category) => (
              <li key={category.id}>
                <AppLink
                  to={`/collections/${category.slug}`}
                  className="no-underline transition-opacity hover:opacity-70"
                >
                  <Badge variant="outline">{category.name}</Badge>
                </AppLink>
              </li>
            ))}
          </ul>
        )}

        <p
          className={cn(
            'inline-flex items-center gap-2 text-sm font-medium',
            inStock ? 'text-text-secondary' : 'text-text-muted'
          )}
          role="status"
        >
          <span
            className={cn(
              'h-1.5 w-1.5 shrink-0 rounded-full',
              inStock ? 'bg-stock' : 'bg-text-muted'
            )}
            aria-hidden
          />
          {inStock ? t('product.inStock') : t('product.outOfStock')}
        </p>
      </div>
    </div>
  );
}
