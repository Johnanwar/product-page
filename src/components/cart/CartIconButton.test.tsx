import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CartIconButton } from 'components/cart/CartIconButton';
import { useCartStore } from 'features/cart/store/cartStore';
import { makeCartItem } from 'test-utils/fixtures';

describe('CartIconButton', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [], isOpen: false });
  });

  it('shows badge and opens cart after hydrate', async () => {
    useCartStore.setState({
      items: [makeCartItem({ quantity: 2 })],
      isOpen: false,
    });

    render(<CartIconButton />);

    expect(await screen.findByText('2')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /cart/i }));
    expect(useCartStore.getState().isOpen).toBe(true);
  });

  it('shows 99+ for large counts', async () => {
    useCartStore.setState({
      items: [makeCartItem({ quantity: 120, maxQuantity: 200 })],
      isOpen: false,
    });
    render(<CartIconButton />);
    expect(await screen.findByText('99+')).toBeInTheDocument();
  });
});
