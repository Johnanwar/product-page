import { render, screen } from '@testing-library/react';
import { ProductPrice } from 'components/product/ProductPrice';

describe('ProductPrice', () => {
  it('shows sale and rating', () => {
    render(
      <ProductPrice
        price={{ regular: 100, sale: 80, payable: 80, onSale: true }}
        soldCount={12}
        rating={4.5}
      />
    );
    expect(screen.getByText(/4\.5/)).toBeInTheDocument();
    expect(screen.getByText(/12/)).toBeInTheDocument();
  });

  it('shows regular price only when not on sale', () => {
    render(
      <ProductPrice
        price={{ regular: 50, sale: null, payable: 50, onSale: false }}
      />
    );
    expect(screen.getAllByText(/E£|£|\$|€/).length).toBeGreaterThan(0);
  });
});
