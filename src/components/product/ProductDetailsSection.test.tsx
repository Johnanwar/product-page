import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';
import { ProductDetailsSection } from 'components/product/ProductDetailsSection';
import { Toast } from 'components/ui/Toast';
import { useCartStore } from 'features/cart/store/cartStore';
import { useUiStore } from 'features/ui/store/uiStore';
import { makeProduct } from 'test-utils/fixtures';
import { renderWithProviders } from 'test-utils/renderWithProviders';

jest.mock('features/product/hooks/useProduct', () => ({
  useProduct: jest.fn(),
}));

const { useProduct } = jest.requireMock('features/product/hooks/useProduct') as {
  useProduct: jest.Mock;
};

describe('ProductDetailsSection', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [] });
    useUiStore.setState({ toast: null });
    useProduct.mockReset();
  });

  it('shows loading skeletons', () => {
    useProduct.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
      refetch: jest.fn(),
      isFetching: false,
    });
    const { container } = renderWithProviders(<ProductDetailsSection />);
    expect(container.querySelectorAll('.animate-pulse').length).toBeGreaterThan(
      0
    );
  });

  it('redirects to 404 when product is missing', async () => {
    useProduct.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
      refetch: jest.fn(),
      isFetching: false,
    });

    renderWithProviders(
      <Routes>
        <Route path="/products/:productSlug" element={<ProductDetailsSection />} />
        <Route path="/404" element={<div>Not Found Page</div>} />
      </Routes>,
      { initialEntries: ['/products/missing'] }
    );

    expect(await screen.findByText('Not Found Page')).toBeInTheDocument();
  });

  it('adds product to cart and shows toast', async () => {
    useProduct.mockReturnValue({
      data: makeProduct(),
      isLoading: false,
      isError: false,
      refetch: jest.fn(),
      isFetching: false,
    });

    renderWithProviders(
      <>
        <ProductDetailsSection />
        <Toast />
      </>
    );

    expect(await screen.findByRole('heading', { name: 'Test Product' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /add to cart/i }));

    await waitFor(() => {
      expect(useCartStore.getState().items).toHaveLength(1);
    });
    expect(screen.getByText(/added to cart/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view cart/i })).toHaveAttribute(
      'href',
      '/cart'
    );
  });

  it('adds product without variants matrix', async () => {
    useProduct.mockReturnValue({
      data: makeProduct({
        variations: [],
        variants: [],
        track_stock: false,
        is_quantity_hidden: true,
      }),
      isLoading: false,
      isError: false,
      refetch: jest.fn(),
      isFetching: false,
    });

    renderWithProviders(<ProductDetailsSection />);
    expect(
      await screen.findByRole('heading', { name: 'Test Product' })
    ).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /add to cart/i }));

    await waitFor(() => {
      expect(useCartStore.getState().items[0].variantId).toBeNull();
    });
  });
});
