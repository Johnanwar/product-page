import { PRODUCT_SLUG, STORE_SLUG } from 'constants/env';
import { apiRequest } from 'lib/api/client';
import { apiEndpoints } from 'lib/api/endpoints';
import { mapEasyOrdersProduct } from 'features/product/api/product.mapper';
import { EasyOrdersProductResponse } from 'features/product/api/product.types';
import { Product } from 'features/product/types';

export interface GetProductBySlugParams {
  storeSlug?: string;
  productSlug?: string;
  join?: string;
}

export async function getProductBySlug(
  params: GetProductBySlugParams = {}
): Promise<Product> {
  const storeSlug = params.storeSlug ?? STORE_SLUG;
  const productSlug = params.productSlug ?? PRODUCT_SLUG;
  const join = params.join ?? 'reviews';

  const payload = await apiRequest<EasyOrdersProductResponse>(
    apiEndpoints.baseUrl,
    apiEndpoints.products.bySlug(storeSlug, productSlug),
    {
      method: 'GET',
      params: { join },
    }
  );

  return mapEasyOrdersProduct(payload);
}
