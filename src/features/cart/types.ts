export interface CartItem {
  lineId: string;
  productId: string;
  variantId: string | null;
  slug: string;
  name: string;
  image: string;
  unitPrice: number;
  compareAtPrice?: number;
  quantity: number;
  maxQuantity?: number;
  selectedVariations: Record<string, string>;
}
