import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { PRODUCT_SLUG, STORE_SLUG } from 'constants/env';
import { getRelatedProducts } from 'features/product/api/product.api';
import { productKeys } from 'features/product/api/product.keys';
import { useProduct } from 'features/product/hooks/useProduct';

export function useRelatedProducts(
  storeSlug = STORE_SLUG,
  productSlug?: string
) {
  const { productSlug: routeSlug } = useParams<{ productSlug?: string }>();
  const excludeSlug = productSlug ?? routeSlug ?? PRODUCT_SLUG;
  const { data: product } = useProduct(storeSlug, excludeSlug);
  const categoryId = product?.categories?.[0]?.id;

  return useQuery({
    queryKey: productKeys.related(storeSlug, excludeSlug, categoryId),
    queryFn: () =>
      getRelatedProducts({
        storeSlug,
        excludeSlug,
        categoryId,
        limit: 5,
      }),
    staleTime: 60_000,
    retry: 1,
  });
}
