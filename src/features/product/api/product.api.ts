import {
  POPULAR_PRODUCT_SLUGS,
  PRODUCT_SLUG,
  RELATED_PRODUCT_SLUGS,
  STORE_SLUG,
} from 'constants/env';
import { ApiError, apiRequest } from 'lib/api/client';
import { apiEndpoints } from 'lib/api/endpoints';
import {
  mapEasyOrdersProduct,
  mapToRelatedProductItem,
  normalizeProductList,
} from 'features/product/api/product.mapper';
import { EasyOrdersProductResponse } from 'features/product/api/product.types';
import {
  RELATED_PRODUCTS,
  RelatedProductItem,
} from 'features/product/data/relatedProducts';
import { Product } from 'features/product/types';

export interface GetProductBySlugParams {
  storeSlug?: string;
  productSlug?: string;
  join?: string;
}

export interface GetProductsListParams {
  limit?: number;
  page?: number;
  sort?: string;
  filters?: string[];
  join?: string;
}

export interface CatalogProductsParams {
  storeSlug?: string;
  excludeSlug?: string;
  categoryId?: string;
  limit?: number;
  sort?: string;
  slugs?: string[];
}

function getApiKey() {
  return process.env.REACT_APP_API_KEY ?? '';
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

export async function getProductsList(
  params: GetProductsListParams = {}
): Promise<Product[]> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new ApiError('Api-Key not configured', 401);
  }

  const payload = await apiRequest<unknown>(
    apiEndpoints.baseUrl,
    apiEndpoints.products.list,
    {
      method: 'GET',
      headers: { 'Api-Key': apiKey },
      params: {
        limit: params.limit ?? 10,
        page: params.page ?? 1,
        sort: params.sort,
        join: params.join ?? 'reviews',
        filter: params.filters,
      },
    }
  );

  return normalizeProductList(payload).map(mapEasyOrdersProduct);
}

async function getProductsBySlugs(
  storeSlug: string,
  slugs: string[]
): Promise<Product[]> {
  const unique = Array.from(new Set(slugs.filter(Boolean)));
  if (!unique.length) return [];

  const results = await Promise.allSettled(
    unique.map((productSlug) =>
      getProductBySlug({ storeSlug, productSlug, join: 'reviews' })
    )
  );

  return results
    .filter(
      (result): result is PromiseFulfilledResult<Product> =>
        result.status === 'fulfilled'
    )
    .map((result) => result.value);
}

function toRelatedItems(
  products: Product[],
  excludeSlug?: string,
  limit = 5
): RelatedProductItem[] {
  return products
    .filter((product) => product.slug !== excludeSlug)
    .slice(0, limit)
    .map((product) => mapToRelatedProductItem(product));
}

function mockRelatedItems(excludeSlug?: string, limit = 5): RelatedProductItem[] {
  return RELATED_PRODUCTS.filter((item) => item.slug !== excludeSlug).slice(
    0,
    limit
  );
}

async function resolveCatalogProducts(
  params: CatalogProductsParams
): Promise<RelatedProductItem[]> {
  const storeSlug = params.storeSlug ?? STORE_SLUG;
  const limit = params.limit ?? 5;
  const excludeSlug = params.excludeSlug;
  const slugFallback = params.slugs ?? [];
  const apiKey = getApiKey();

  if (apiKey) {
    const filters = params.categoryId
      ? [`category_id||eq||${params.categoryId}`]
      : undefined;
    const products = await getProductsList({
      limit: limit + (excludeSlug ? 1 : 0),
      sort: params.sort,
      filters,
      join: 'reviews',
    });
    const items = toRelatedItems(products, excludeSlug, limit);
    if (items.length) return items;
  }

  if (slugFallback.length) {
    const products = await getProductsBySlugs(storeSlug, slugFallback);
    const items = toRelatedItems(products, excludeSlug, limit);
    if (items.length) return items;
  }

  return mockRelatedItems(excludeSlug, limit);
}

export async function getRelatedProducts(
  params: CatalogProductsParams = {}
): Promise<RelatedProductItem[]> {
  try {
    return await resolveCatalogProducts({
      ...params,
      slugs: params.slugs ?? RELATED_PRODUCT_SLUGS,
    });
  } catch {
    return mockRelatedItems(params.excludeSlug, params.limit ?? 5);
  }
}

export async function getPopularProducts(
  params: CatalogProductsParams = {}
): Promise<RelatedProductItem[]> {
  try {
    return await resolveCatalogProducts({
      ...params,
      sort: params.sort ?? 'price,DESC',
      categoryId: undefined,
      slugs: params.slugs ?? POPULAR_PRODUCT_SLUGS,
    });
  } catch {
    return mockRelatedItems(params.excludeSlug, params.limit ?? 5);
  }
}
