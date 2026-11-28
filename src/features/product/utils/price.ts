import { Product, ProductVariant } from 'features/product/types';

export interface ResolvedPrice {
  regular: number;
  sale: number | null;
  payable: number;
  onSale: boolean;
}

export function resolvePrice(
  product: Product,
  variant?: ProductVariant | null
): ResolvedPrice {
  const regular = variant?.price ?? product.price;
  const variantSale =
    variant && variant.sale_price > 0 ? variant.sale_price : null;
  const productSale = product.sale_price > 0 ? product.sale_price : null;
  const sale = variantSale ?? productSale;
  const onSale = sale != null && sale < regular;

  return {
    regular,
    sale: onSale ? sale : null,
    payable: onSale && sale != null ? sale : regular,
    onSale,
  };
}
