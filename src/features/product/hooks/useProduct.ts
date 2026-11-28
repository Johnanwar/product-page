import { useQuery } from '@tanstack/react-query';
import { PRODUCT_SLUG, STORE_SLUG } from 'constants/env';
import { fetchProduct } from 'features/product/api/fetchProduct';

export function useProduct(
  storeSlug = STORE_SLUG,
  productSlug = PRODUCT_SLUG
) {
  return useQuery({
    queryKey: ['product', storeSlug, productSlug],
    queryFn: () => fetchProduct(storeSlug, productSlug),
    staleTime: 60_000,
    retry: 1,
  });
}
