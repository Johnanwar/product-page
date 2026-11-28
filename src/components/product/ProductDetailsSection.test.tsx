import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProductDetailsSection } from 'components/product/ProductDetailsSection';
import { useCartStore } from 'features/cart/store/cartStore';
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
    useCartStore.setState({ items: [], isOpen: false });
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

  it('shows error and retries', async () => {
    const refetch = jest.fn();
    useProduct.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
      refetch,
      isFetching: false,
    });

    renderWithProviders(<ProductDetailsSection />);
    await userEvent.click(screen.getByRole('button', { name: /retry/i }));
    expect(refetch).toHaveBeenCalled();
  });

  it('adds product to cart', async () => {
    useProduct.mockReturnValue({
      data: makeProduct(),
      isLoading: false,
      isError: false,
      refetch: jest.fn(),
      isFetching: false,
    });

    renderWithProviders(<ProductDetailsSection />);

    expect(await screen.findByRole('heading', { name: 'Test Product' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /add to cart/i }));

    await waitFor(() => {
      expect(useCartStore.getState().items).toHaveLength(1);
      expect(useCartStore.getState().isOpen).toBe(true);
    });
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
