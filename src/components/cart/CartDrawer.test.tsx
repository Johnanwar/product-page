import { act, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CartDrawer } from 'components/cart/CartDrawer';
import { useCartStore } from 'features/cart/store/cartStore';
import { makeCartItem } from 'test-utils/fixtures';
import { renderWithProviders } from 'test-utils/renderWithProviders';

describe('CartDrawer', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [], isOpen: false });
  });

  it('shows empty state', async () => {
    renderWithProviders(<CartDrawer />);
    act(() => {
      useCartStore.getState().openCart();
    });

    expect(await screen.findByText(/your cart is empty/i)).toBeInTheDocument();
  });

  it('updates and removes items', async () => {
    useCartStore.setState({
      items: [makeCartItem({ quantity: 2, maxQuantity: 5 })],
      isOpen: true,
    });

    renderWithProviders(<CartDrawer />);

    expect(await screen.findByText('Test Product')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: /increase quantity/i }));
    await waitFor(() => {
      expect(useCartStore.getState().items[0].quantity).toBe(3);
    });

    await userEvent.click(screen.getByRole('button', { name: /remove/i }));
    await waitFor(() => {
      expect(useCartStore.getState().items).toHaveLength(0);
    });
  });

  it('updates quantity with spinbutton keyboard', async () => {
    useCartStore.setState({
      items: [makeCartItem({ quantity: 2, maxQuantity: 5 })],
      isOpen: true,
    });

    renderWithProviders(<CartDrawer />);

    const spin = await screen.findByRole('spinbutton');
    spin.focus();
    await userEvent.keyboard('{ArrowUp}');

    await waitFor(() => {
      expect(useCartStore.getState().items[0].quantity).toBe(3);
    });
  });

  it('disables increase at max quantity', async () => {
    useCartStore.setState({
      items: [makeCartItem({ quantity: 5, maxQuantity: 5 })],
      isOpen: true,
    });

    renderWithProviders(<CartDrawer />);

    expect(
      await screen.findByRole('button', { name: /increase quantity/i })
    ).toBeDisabled();
  });

  it('allows increase when max quantity is unset', async () => {
    useCartStore.setState({
      items: [makeCartItem({ quantity: 2, maxQuantity: undefined })],
      isOpen: true,
    });

    renderWithProviders(<CartDrawer />);
    await userEvent.click(
      await screen.findByRole('button', { name: /increase quantity/i })
    );
    await waitFor(() => {
      expect(useCartStore.getState().items[0].quantity).toBe(3);
    });
  });
});
