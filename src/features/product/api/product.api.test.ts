import {
  getPopularProducts,
  getProductBySlug,
  getProductsList,
  getRelatedProducts,
} from 'features/product/api/product.api';
import { RELATED_PRODUCTS } from 'features/product/data/relatedProducts';
import { makeApiProduct } from 'test-utils/fixtures';

describe('product.api', () => {
  const originalKey = process.env.REACT_APP_API_KEY;

  afterEach(() => {
    process.env.REACT_APP_API_KEY = originalKey;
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

    const fallback = await getProductBySlug();
    expect(fallback.name).toBe('Mapped');
  });

  it('falls back to mock related products without api key', async () => {
    delete process.env.REACT_APP_API_KEY;
    const items = await getRelatedProducts({ excludeSlug: 'missing', limit: 2 });
    expect(items).toHaveLength(2);
    expect(items[0].id).toBe(RELATED_PRODUCTS[0].id);
  });

  it('falls back to mock popular products without api key', async () => {
    delete process.env.REACT_APP_API_KEY;
    const items = await getPopularProducts({ limit: 3 });
    expect(items).toHaveLength(3);
  });

  it('rejects product list without api key', async () => {
    delete process.env.REACT_APP_API_KEY;
    await expect(getProductsList()).rejects.toMatchObject({ status: 401 });
  });

  it('lists products with Api-Key header', async () => {
    process.env.REACT_APP_API_KEY = 'test-key';
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => [makeApiProduct({ slug: 'a', name: 'A' })],
    }) as jest.Mock;

    const products = await getProductsList({ limit: 5 });
    expect(products[0].name).toBe('A');
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('external-apps/products'),
      expect.objectContaining({
        headers: expect.objectContaining({ 'Api-Key': 'test-key' }),
      })
    );
  });

  it('maps related products from list payload shapes', async () => {
    process.env.REACT_APP_API_KEY = 'test-key';
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => ({
        data: [
          makeApiProduct({ id: '1', slug: 'keep', name: 'Keep' }),
          makeApiProduct({ id: '2', slug: 'skip-me', name: 'Skip' }),
        ],
      }),
    }) as jest.Mock;

    const items = await getRelatedProducts({
      excludeSlug: 'skip-me',
      categoryId: 'cat-1',
      limit: 5,
    });

    expect(items).toHaveLength(1);
    expect(items[0].slug).toBe('keep');
    const calledUrl = (global.fetch as jest.Mock).mock.calls[0][0] as string;
    expect(decodeURIComponent(calledUrl)).toContain('category_id||eq||cat-1');
  });

  it('loads related products by slug list when no api key', async () => {
    delete process.env.REACT_APP_API_KEY;
    global.fetch = jest.fn().mockImplementation(async (url: string) => ({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () =>
        makeApiProduct({
          slug: String(url).includes('slug-b') ? 'slug-b' : 'slug-a',
          name: 'From Slug',
          sale_price: 12,
        }),
    })) as jest.Mock;

    const related = await getRelatedProducts({
      slugs: ['slug-a', 'slug-a', ''],
      excludeSlug: 'other',
    });
    expect(related[0].slug).toBe('slug-a');

    const excluded = await getRelatedProducts({
      slugs: ['slug-a'],
      excludeSlug: 'slug-a',
    });
    expect(excluded[0].id).toBe(RELATED_PRODUCTS[0].id);

    const emptySlugs = await getRelatedProducts({ slugs: ['', ''] });
    expect(emptySlugs.length).toBeGreaterThan(0);

    const popular = await getPopularProducts({
      slugs: ['slug-b'],
    });
    expect(popular[0].slug).toBe('slug-b');
  });

  it('falls back to mock when list request fails', async () => {
    process.env.REACT_APP_API_KEY = 'bad-key';
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 401,
      headers: { get: () => 'application/json' },
      json: async () => ({ message: 'unauthorized' }),
    }) as jest.Mock;

    const related = await getRelatedProducts({ limit: 1 });
    expect(related).toHaveLength(1);

    const popular = await getPopularProducts({ limit: 1 });
    expect(popular).toHaveLength(1);
  });

  it('falls back when api list is empty or slugs fail', async () => {
    process.env.REACT_APP_API_KEY = 'test-key';
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: () => 'application/json' },
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: false,
        status: 404,
        headers: { get: () => 'application/json' },
        json: async () => ({ message: 'missing' }),
      }) as jest.Mock;

    const items = await getRelatedProducts({
      excludeSlug: 'x',
      slugs: ['missing'],
      limit: 2,
    });
    expect(items).toHaveLength(2);
  });
});
