import { useQuery } from '@tanstack/react-query';
import { PRODUCT_SLUG, STORE_SLUG } from 'constants/env';
import { getProductBySlug } from 'features/product/api/product.api';
import { productKeys } from 'features/product/api/product.keys';

export function useProduct(
  storeSlug = STORE_SLUG,
  productSlug = PRODUCT_SLUG
) {
  return useQuery({
    queryKey: productKeys.bySlug(storeSlug, productSlug),
    queryFn: () =>
      getProductBySlug({
        storeSlug,
        productSlug,
        join: 'reviews',
      }),
    staleTime: 60_000,
    retry: 1,
  });
}
