import { waitFor } from '@testing-library/react';
import { renderHook } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { PropsWithChildren } from 'react';
import { useProduct } from 'features/product/hooks/useProduct';
import { makeApiProduct } from 'test-utils/fixtures';

function wrapper({ children }: PropsWithChildren) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return (
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={['/products/api-slug']}>
        <Routes>
          <Route path="/products/:productSlug" element={children} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  );
}

describe('useProduct', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('loads product by route slug', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => makeApiProduct({ slug: 'api-slug', name: 'From Route' }),
    }) as jest.Mock;

    const { result } = renderHook(() => useProduct(), { wrapper });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    expect(result.current.data?.name).toBe('From Route');
  });
});
