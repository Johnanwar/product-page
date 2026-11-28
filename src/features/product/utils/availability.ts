import { Product, ProductVariant } from 'features/product/types';

export function isPurchasable(
  trackStock: boolean,
  disableOrdersForNoStock: boolean,
  quantity: number
): boolean {
  if (!trackStock) return true;
  if (!disableOrdersForNoStock) return true;
  return quantity > 0;
}

export function isProductAvailable(product: Product): boolean {
  return isPurchasable(
    product.track_stock,
    product.disable_orders_for_no_stock,
    product.quantity
  );
}

export function isVariantAvailable(
  product: Product,
  variant: ProductVariant
): boolean {
  return isPurchasable(
    product.track_stock,
    product.disable_orders_for_no_stock,
    variant.quantity
  );
}

export function findVariant(
  product: Product,
  selected: Record<string, string>
): ProductVariant | null {
  const keys = product.variations.map((item) => item.name);
  if (keys.some((key) => !selected[key])) return null;

  return (
    product.variants.find((variant) =>
      keys.every((key) =>
        variant.variation_props.some(
          (prop) => prop.variation === key && prop.variation_prop === selected[key]
        )
      )
    ) ?? null
  );
}

export function isOptionAvailable(
  product: Product,
  selected: Record<string, string>,
  variationName: string,
  optionName: string
): boolean {
  const next = { ...selected, [variationName]: optionName };

  return product.variants.some((variant) => {
    const matchesPartial = Object.entries(next).every(([key, value]) =>
      variant.variation_props.some(
        (prop) => prop.variation === key && prop.variation_prop === value
      )
    );
    if (!matchesPartial) return false;
    return isVariantAvailable(product, variant);
  });
}
