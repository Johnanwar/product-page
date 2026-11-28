import { screen } from '@testing-library/react';
import { CartIconButton } from 'components/cart/CartIconButton';
import { useCartStore } from 'features/cart/store/cartStore';
import { makeCartItem } from 'test-utils/fixtures';
import { renderWithProviders } from 'test-utils/renderWithProviders';

describe('CartIconButton', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [] });
  });

  it('shows badge and links to cart page', async () => {
    useCartStore.setState({
      items: [makeCartItem({ quantity: 2 })],
    });

    renderWithProviders(<CartIconButton />);

    expect(await screen.findByText('2')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /cart/i })).toHaveAttribute(
      'href',
      '/cart'
    );
  });

  it('shows 99+ for large counts', async () => {
    useCartStore.setState({
      items: [makeCartItem({ quantity: 120, maxQuantity: 200 })],
    });
    renderWithProviders(<CartIconButton />);
    expect(await screen.findByText('99+')).toBeInTheDocument();
  });
});
