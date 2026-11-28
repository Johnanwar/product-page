import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WishlistPage } from 'pages/WishlistPage/WishlistPage';
import { useWishlistStore } from 'features/wishlist/store/wishlistStore';
import { renderWithProviders } from 'test-utils/renderWithProviders';

describe('WishlistPage', () => {
  beforeEach(() => {
    localStorage.clear();
    useWishlistStore.setState({ items: [] });
  });

  it('shows empty state', () => {
    renderWithProviders(<WishlistPage />);
    expect(screen.getByText(/your wishlist is empty/i)).toBeInTheDocument();
  });

  it('removes a wishlist item', async () => {
    useWishlistStore.setState({
      items: [
        {
          productId: 'p1',
          slug: 'p1',
          name: 'Saved Product',
          image: '/a.jpg',
          unitPrice: 20,
        },
      ],
    });

    renderWithProviders(<WishlistPage />);
    expect(screen.getByText('Saved Product')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /remove/i }));
    expect(useWishlistStore.getState().items).toHaveLength(0);
  });

  it('clears wishlist items', async () => {
    useWishlistStore.setState({
      items: [
        {
          productId: 'p2',
          slug: 'p2',
          name: 'Another',
          image: '/b.jpg',
          unitPrice: 12,
        },
      ],
    });

    renderWithProviders(<WishlistPage />);
    await userEvent.click(
      screen.getByRole('button', { name: /clear wishlist/i })
    );
    expect(useWishlistStore.getState().items).toHaveLength(0);
  });
});
