import { screen } from '@testing-library/react';
import { ProductInfo } from 'components/product/ProductInfo';
import { renderWithProviders } from 'test-utils/renderWithProviders';

describe('ProductInfo', () => {
  it('renders brand, title, categories and stock', () => {
    renderWithProviders(
      <ProductInfo
        brand="Brand"
        title="Title"
        inStock
        categories={[
          { id: 'c1', name: 'Women', slug: 'women' },
          { id: 'c2', name: 'Tops', slug: 'tops' },
        ]}
      />
    );

    expect(screen.getByText('Brand')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Title' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Women' })).toHaveAttribute(
      'href',
      '/collections/women'
    );
    expect(screen.getByRole('status')).toHaveTextContent(/in stock/i);
  });

  it('shows out of stock status', () => {
    renderWithProviders(
      <ProductInfo title="Title" inStock={false} categories={[]} />
    );
    expect(screen.getByRole('status')).toHaveTextContent(/out of stock/i);
  });
});
