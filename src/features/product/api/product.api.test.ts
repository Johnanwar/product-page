import { getProductBySlug } from 'features/product/api/product.api';
import { makeApiProduct } from 'test-utils/fixtures';

describe('getProductBySlug', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('fetches and maps product', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => makeApiProduct({ name: 'Mapped' }),
    }) as jest.Mock;

    const product = await getProductBySlug({
      storeSlug: 'store',
      productSlug: 'slug-1',
    });

    expect(product.name).toBe('Mapped');
    expect(global.fetch).toHaveBeenCalled();
  });
});
