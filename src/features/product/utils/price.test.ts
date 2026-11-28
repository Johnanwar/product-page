import { resolvePrice } from 'features/product/utils/price';
import { makeProduct, makeVariant } from 'test-utils/fixtures';

describe('resolvePrice', () => {
  it('uses product price when no variant', () => {
    const product = makeProduct({ price: 100, sale_price: 80 });
    expect(resolvePrice(product)).toEqual({
      regular: 100,
      sale: 80,
      payable: 80,
      onSale: true,
    });
  });

  it('prefers variant price and sale', () => {
    const product = makeProduct({ price: 100, sale_price: 90 });
    const variant = makeVariant({ price: 120, sale_price: 60 });
    expect(resolvePrice(product, variant)).toEqual({
      regular: 120,
      sale: 60,
      payable: 60,
      onSale: true,
    });
  });

  it('ignores zero sale_price and sale >= regular', () => {
    const product = makeProduct({ price: 50, sale_price: 0 });
    expect(resolvePrice(product).onSale).toBe(false);
    expect(resolvePrice(product).payable).toBe(50);

    const variant = makeVariant({ price: 40, sale_price: 40 });
    expect(resolvePrice(product, variant).onSale).toBe(false);
  });
});
