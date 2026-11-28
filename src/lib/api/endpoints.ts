import { API_BASE_URL } from 'constants/env';

export const apiEndpoints = {
  baseUrl: API_BASE_URL,
  products: {
    bySlug: (storeSlug: string, productSlug: string) =>
      `products/slug/${storeSlug}/${productSlug}`,
    list: 'external-apps/products',
  },
} as const;
