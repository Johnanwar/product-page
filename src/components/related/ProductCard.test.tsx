import { screen } from '@testing-library/react';
import { RELATED_PRODUCTS } from 'features/product/data/relatedProducts';
import { renderWithProviders } from 'test-utils/renderWithProviders';
import { ProductCard } from './ProductCard';

describe('ProductCard', () => {
  it('renders product details and link', () => {
    const product = RELATED_PRODUCTS[0];
    renderWithProviders(<ProductCard product={product} />);

    expect(screen.getByText(product.brand)).toBeInTheDocument();
    expect(screen.getByText(product.name)).toBeInTheDocument();
    expect(screen.getByText(product.rating.toFixed(1))).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: new RegExp(product.brand, 'i') })
    ).toHaveAttribute('href', `/products/${product.slug}`);
  });
});
