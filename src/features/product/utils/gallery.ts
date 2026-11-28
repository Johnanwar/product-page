import { mapProductGallery } from 'features/product/api/product.mapper';
import { GalleryImage, Product } from 'features/product/types';

export function buildGalleryImages(
  product: Product,
  selectedColorImage?: string | null
): GalleryImage[] {
  return mapProductGallery(product, selectedColorImage);
}
