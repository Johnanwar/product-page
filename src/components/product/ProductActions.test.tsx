import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProductActions } from 'components/product/ProductActions';
import { renderWithProviders } from 'test-utils/renderWithProviders';

describe('ProductActions', () => {
  it('fires add and checkout handlers', async () => {
    const onAddToCart = jest.fn();
    const onCheckout = jest.fn();

    renderWithProviders(
      <ProductActions
        canAddToCart
        onAddToCart={onAddToCart}
        onCheckout={onCheckout}
        validationMessage="Please select all options"
      />
    );

    expect(screen.getByText(/please select all options/i)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /add to cart/i }));
    await userEvent.click(screen.getByRole('button', { name: /checkout now/i }));
    expect(onAddToCart).toHaveBeenCalled();
    expect(onCheckout).toHaveBeenCalled();
  });

  it('disables buttons when cannot add', () => {
    renderWithProviders(
      <ProductActions
        canAddToCart={false}
        onAddToCart={jest.fn()}
        onCheckout={jest.fn()}
      />
    );
    expect(screen.getByRole('button', { name: /add to cart/i })).toBeDisabled();
  });
});
