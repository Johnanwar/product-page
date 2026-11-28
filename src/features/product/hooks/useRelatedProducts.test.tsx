import { waitFor } from '@testing-library/react';
import { renderHook } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { PropsWithChildren } from 'react';
import * as productApi from 'features/product/api/product.api';
import { useRelatedProducts } from 'features/product/hooks/useRelatedProducts';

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

describe('useRelatedProducts', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('loads related products for route slug', async () => {
    jest.spyOn(productApi, 'getProductBySlug').mockResolvedValue({
      id: 'p1',
      name: 'Main',
      slug: 'api-slug',
      price: 10,
      sale_price: 0,
      description: '',
      thumb: '',
      images: [],
      quantity: 1,
      track_stock: false,
      disable_orders_for_no_stock: false,
      is_quantity_hidden: false,
      variations: [],
      variants: [],
      categories: [{ id: 'cat-1', name: 'Cat', slug: 'cat' }],
      reviews: null,
    });
    jest.spyOn(productApi, 'getRelatedProducts').mockResolvedValue([
      {
        id: 'r1',
        slug: 'one',
        brand: 'Brand',
        name: 'One',
        price: 10,
        rating: 4.5,
        soldCount: 1,
        image: '/a.png',
      },
    ]);

    const { result } = renderHook(() => useRelatedProducts(), { wrapper });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    expect(result.current.data).toHaveLength(1);
  });
});
