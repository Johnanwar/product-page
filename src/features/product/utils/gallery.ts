import { Product } from 'features/product/types';

export function buildGalleryImages(
  product: Product,
  selectedColorImage?: string | null
): string[] {
  const urls = [product.thumb, ...(product.images ?? [])];

  if (selectedColorImage) {
    urls.unshift(selectedColorImage);
  }

  return Array.from(new Set(urls.filter(Boolean)));
}
