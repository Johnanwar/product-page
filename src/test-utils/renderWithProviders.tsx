import { PropsWithChildren, ReactElement } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, RenderOptions } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

interface RenderWithProvidersOptions extends Omit<RenderOptions, 'wrapper'> {
  initialEntries?: string[];
  routePath?: string;
}

function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });
}

export function renderWithProviders(
  ui: ReactElement,
  {
    initialEntries = ['/'],
    routePath,
    ...renderOptions
  }: RenderWithProvidersOptions = {}
) {
  const queryClient = createTestQueryClient();

  function Wrapper({ children }: PropsWithChildren) {
    return (
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={initialEntries}>
          {routePath ? (
            <Routes>
              <Route path={routePath} element={children} />
            </Routes>
          ) : (
            children
          )}
        </MemoryRouter>
      </QueryClientProvider>
    );
  }

  return {
    queryClient,
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
  };
}

/** Minimal EasyOrders product payload for fetch mocks. */
export const mockEasyOrdersProduct = {
  id: 'test-product',
  name: 'Test Product',
  slug: 'test-product',
  price: 40,
  sale_price: 28,
  description: '<p>Test description</p>',
  thumb: '/images/thumb.png',
  images: ['/images/a.png'],
  quantity: 10,
  track_stock: false,
  disable_orders_for_no_stock: false,
  is_quantity_hidden: true,
  custom_currency: 'GBP',
  variations: [],
  variants: [],
  categories: [{ id: 'cat-1', name: 'Women', slug: 'women' }],
  reviews: [{ id: 'r1', rating: 4.5, user_name: 'A', comment: 'Nice' }],
};

export function mockProductFetch(
  product: typeof mockEasyOrdersProduct = mockEasyOrdersProduct
) {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    headers: { get: () => 'application/json' },
    json: async () => product,
  }) as jest.Mock;
}
