export const productKeys = {
  all: ['products'] as const,
  bySlug: (storeSlug: string, productSlug: string) =>
    [...productKeys.all, 'slug', storeSlug, productSlug] as const,
  related: (
    storeSlug: string,
    excludeSlug?: string,
    categoryId?: string
  ) =>
    [
      ...productKeys.all,
      'related',
      storeSlug,
      excludeSlug ?? '',
      categoryId ?? '',
    ] as const,
  popular: (storeSlug: string, excludeSlug?: string) =>
    [...productKeys.all, 'popular', storeSlug, excludeSlug ?? ''] as const,
};
