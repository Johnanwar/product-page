import { ApiError, apiRequest } from 'lib/api/client';

describe('apiRequest', () => {
  const baseUrl = 'https://api.example.com';

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('returns json on success', async () => {
    const fetchMock = jest.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      headers: { get: () => 'application/json' },
      json: async () => ({ id: '1', name: 'ok' }),
    } as unknown as Response);

    const result = await apiRequest<{ id: string; name: string }>(
      baseUrl,
      '/products/1'
    );

    expect(result).toEqual({ id: '1', name: 'ok' });
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.example.com/products/1',
      expect.objectContaining({
        headers: expect.objectContaining({ Accept: 'application/json' }),
      })
    );
  });

  it('throws ApiError when response is not ok', async () => {
    jest.spyOn(global, 'fetch').mockResolvedValue({
      ok: false,
      status: 404,
      headers: { get: () => 'application/json' },
      json: async () => ({ message: 'missing' }),
    } as unknown as Response);

    await expect(apiRequest(baseUrl, '/missing')).rejects.toMatchObject({
      name: 'ApiError',
      status: 404,
      body: { message: 'missing' },
    });

    await expect(apiRequest(baseUrl, '/missing')).rejects.toBeInstanceOf(
      ApiError
    );
  });

  it('builds query params and skips empty values', async () => {
    const fetchMock = jest.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      headers: { get: () => 'application/json' },
      json: async () => ({}),
    } as unknown as Response);

    await apiRequest(baseUrl, 'products', {
      params: {
        page: 2,
        q: 'shirt',
        empty: '',
        missing: undefined,
        nil: null,
        active: true,
      },
    });

    const calledUrl = fetchMock.mock.calls[0][0] as string;
    expect(calledUrl).toContain('page=2');
    expect(calledUrl).toContain('q=shirt');
    expect(calledUrl).toContain('active=true');
    expect(calledUrl).not.toContain('empty=');
    expect(calledUrl).not.toContain('missing=');
    expect(calledUrl).not.toContain('nil=');
  });

  it('appends repeated array query params', async () => {
    const fetchMock = jest.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      headers: { get: () => 'application/json' },
      json: async () => ({}),
    } as unknown as Response);

    await apiRequest(baseUrl, 'products', {
      params: {
        filter: ['price||gte||10', 'quantity||ne||0'],
      },
    });

    const calledUrl = fetchMock.mock.calls[0][0] as string;
    expect(calledUrl).toContain('filter=price');
    expect(calledUrl).toContain('filter=quantity');
  });

  it('stringifies json body and sets content-type', async () => {
    const fetchMock = jest.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      headers: { get: () => 'application/json' },
      json: async () => ({ ok: true }),
    } as unknown as Response);

    await apiRequest(baseUrl, '/cart', {
      method: 'POST',
      body: { productId: 'p1', quantity: 2 },
    });

    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.example.com/cart',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ productId: 'p1', quantity: 2 }),
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
          Accept: 'application/json',
        }),
      })
    );
  });
});
