import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CartPage } from 'pages/CartPage/CartPage';
import { useCartStore } from 'features/cart/store/cartStore';
import { makeCartItem } from 'test-utils/fixtures';
import { renderWithProviders } from 'test-utils/renderWithProviders';

describe('CartPage', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [] });
  });

  it('shows empty state', () => {
    renderWithProviders(<CartPage />);
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
  });

  it('updates removes and clears items', async () => {
    useCartStore.setState({
      items: [makeCartItem({ quantity: 2, maxQuantity: 5 })],
    });

    renderWithProviders(<CartPage />);

    expect(screen.getByText('Test Product')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: /increase quantity/i }));
    await waitFor(() => {
      expect(useCartStore.getState().items[0].quantity).toBe(3);
    });

    await userEvent.click(screen.getByRole('button', { name: /clear all/i }));
    await waitFor(() => {
      expect(useCartStore.getState().items).toHaveLength(0);
    });
  });

  it('updates quantity with spinbutton keyboard', async () => {
    useCartStore.setState({
      items: [makeCartItem({ quantity: 2, maxQuantity: 5 })],
    });

    renderWithProviders(<CartPage />);

    const spin = await screen.findByRole('spinbutton');
    spin.focus();
    await userEvent.keyboard('{ArrowUp}');

    await waitFor(() => {
      expect(useCartStore.getState().items[0].quantity).toBe(3);
    });
  });
});
