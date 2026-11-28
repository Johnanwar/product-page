export const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL ?? 'https://api.easy-orders.net/api/v1';

export const STORE_SLUG = process.env.REACT_APP_STORE_SLUG ?? 'clear-theme';

export const PRODUCT_SLUG = process.env.REACT_APP_PRODUCT_SLUG ?? 'Sneakers12';

export const DEFAULT_CURRENCY_ENV =
  process.env.REACT_APP_DEFAULT_CURRENCY ?? 'EGP';

export function parseSlugList(value?: string): string[] {
  if (!value) return [];
  return value
    .split(',')
    .map((slug) => slug.trim())
    .filter(Boolean);
}

/** Comma-separated product slugs for related/popular when no API key. */
export const RELATED_PRODUCT_SLUGS = parseSlugList(
  process.env.REACT_APP_RELATED_PRODUCT_SLUGS
);

export const POPULAR_PRODUCT_SLUGS = parseSlugList(
  process.env.REACT_APP_POPULAR_PRODUCT_SLUGS
);
