import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { PRODUCT_SLUG, STORE_SLUG } from 'constants/env';
import { getProductBySlug } from 'features/product/api/product.api';
import { productKeys } from 'features/product/api/product.keys';

export function useProduct(
  storeSlug = STORE_SLUG,
  productSlug?: string
) {
  const { productSlug: routeSlug } = useParams<{ productSlug?: string }>();
  const resolvedSlug = productSlug ?? routeSlug ?? PRODUCT_SLUG;

  return useQuery({
    queryKey: productKeys.bySlug(storeSlug, resolvedSlug),
    queryFn: () =>
      getProductBySlug({
        storeSlug,
        productSlug: resolvedSlug,
        join: 'reviews',
      }),
    enabled: Boolean(resolvedSlug),
    staleTime: 60_000,
    retry: 1,
  });
}
