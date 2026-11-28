import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { VariationSelector } from 'components/product/VariationSelector';
import { makeProduct } from 'test-utils/fixtures';
import { renderWithProviders } from 'test-utils/renderWithProviders';

describe('VariationSelector', () => {
  it('selects color and size options', async () => {
    const onSelect = jest.fn();
    const product = makeProduct();

    renderWithProviders(
      <VariationSelector
        product={product}
        selected={{ color: 'brown', size: '40' }}
        onSelect={onSelect}
        isOptionAvailable={() => true}
      />
    );

    await userEvent.click(screen.getByRole('radio', { name: 'black' }));
    expect(onSelect).toHaveBeenCalledWith('color', 'black');

    await userEvent.click(screen.getByRole('radio', { name: '42' }));
    expect(onSelect).toHaveBeenCalledWith('size', '42');
  });

  it('moves selection with arrow keys', async () => {
    const onSelect = jest.fn();
    const product = makeProduct();

    renderWithProviders(
      <VariationSelector
        product={product}
        selected={{ color: 'brown', size: '40' }}
        onSelect={onSelect}
        isOptionAvailable={() => true}
      />
    );

    const brown = screen.getByRole('radio', { name: 'brown' });
    brown.focus();
    await userEvent.keyboard('{ArrowRight}');

    expect(onSelect).toHaveBeenCalledWith('color', 'black');
  });

  it('renders color swatches for hex type', async () => {
    const onSelect = jest.fn();
    const product = makeProduct({
      variations: [
        {
          id: 'v-color',
          name: 'color',
          product_id: 'p1',
          type: 'color',
          props: [
            {
              id: 'c1',
              name: 'red',
              variation_id: 'v-color',
              value: '#ff0000',
            },
          ],
        },
      ],
    });

    renderWithProviders(
      <VariationSelector
        product={product}
        selected={{ color: 'red' }}
        onSelect={onSelect}
        isOptionAvailable={() => true}
      />
    );

    await userEvent.click(screen.getByRole('radio', { name: 'red' }));
    expect(onSelect).toHaveBeenCalledWith('color', 'red');
  });
});
