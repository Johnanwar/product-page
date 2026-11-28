import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RELATED_PRODUCTS } from 'features/product/data/relatedProducts';
import { useWishlistStore } from 'features/wishlist/store/wishlistStore';
import { renderWithProviders } from 'test-utils/renderWithProviders';
import { ProductCard } from './ProductCard';

describe('ProductCard', () => {
  beforeEach(() => {
    localStorage.clear();
    useWishlistStore.setState({ items: [] });
  });

  it('renders product details and link', () => {
    const product = RELATED_PRODUCTS[0];
    renderWithProviders(<ProductCard product={product} />);

    expect(screen.getByText(product.brand)).toBeInTheDocument();
    expect(screen.getByText(product.name)).toBeInTheDocument();
    expect(screen.getByText(product.rating.toFixed(1))).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: product.name })
    ).toHaveAttribute('href', `/products/${product.slug}`);
  });

  it('adds product to wishlist from heart button', async () => {
    const product = RELATED_PRODUCTS[0];
    renderWithProviders(<ProductCard product={product} />);

    await userEvent.click(screen.getByRole('button', { name: /wishlist/i }));
    expect(useWishlistStore.getState().hasItem(product.id)).toBe(true);
  });
});
