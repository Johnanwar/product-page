import { API_BASE_URL, PRODUCT_SLUG, STORE_SLUG } from 'constants/env';
import { Product } from 'features/product/types';

export async function fetchProduct(
  storeSlug = STORE_SLUG,
  productSlug = PRODUCT_SLUG
): Promise<Product> {
  const url = `${API_BASE_URL}/products/slug/${storeSlug}/${productSlug}?join=reviews`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to load product (${response.status})`);
  }

  return response.json() as Promise<Product>;
}
