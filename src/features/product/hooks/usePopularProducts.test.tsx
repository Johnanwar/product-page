import { waitFor } from '@testing-library/react';
import { renderHook } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { PropsWithChildren } from 'react';
import * as productApi from 'features/product/api/product.api';
import { usePopularProducts } from 'features/product/hooks/usePopularProducts';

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

describe('usePopularProducts', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('loads popular products for route slug', async () => {
    jest.spyOn(productApi, 'getPopularProducts').mockResolvedValue([
      {
        id: 'p1',
        slug: 'pop-1',
        brand: 'Brand',
        name: 'Popular',
        price: 20,
        rating: 4.8,
        soldCount: 10,
        image: '/p.png',
      },
    ]);

    const { result } = renderHook(() => usePopularProducts(), { wrapper });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    expect(result.current.data?.[0].slug).toBe('pop-1');
  });
});
