import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { PRODUCT_SLUG, STORE_SLUG } from 'constants/env';
import { getPopularProducts } from 'features/product/api/product.api';
import { productKeys } from 'features/product/api/product.keys';

export function usePopularProducts(
  storeSlug = STORE_SLUG,
  productSlug?: string
) {
  const { productSlug: routeSlug } = useParams<{ productSlug?: string }>();
  const excludeSlug = productSlug ?? routeSlug ?? PRODUCT_SLUG;

  return useQuery({
    queryKey: productKeys.popular(storeSlug, excludeSlug),
    queryFn: () =>
      getPopularProducts({
        storeSlug,
        excludeSlug,
        limit: 5,
      }),
    staleTime: 60_000,
    retry: 1,
  });
}
