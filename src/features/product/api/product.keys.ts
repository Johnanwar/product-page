export const productKeys = {
  all: ['products'] as const,
  bySlug: (storeSlug: string, productSlug: string) =>
    [...productKeys.all, 'slug', storeSlug, productSlug] as const,
};
