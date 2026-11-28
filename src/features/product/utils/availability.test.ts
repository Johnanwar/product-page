import {
  findVariant,
  isOptionAvailable,
  isProductAvailable,
  isPurchasable,
  isVariantAvailable,
} from 'features/product/utils/availability';
import { makeProduct, makeVariant } from 'test-utils/fixtures';

describe('availability', () => {
  it('isPurchasable respects stock flags', () => {
    expect(isPurchasable(false, true, 0)).toBe(true);
    expect(isPurchasable(true, false, 0)).toBe(true);
    expect(isPurchasable(true, true, 0)).toBe(false);
    expect(isPurchasable(true, true, 2)).toBe(true);
  });

  it('checks product and variant availability', () => {
    const product = makeProduct({ quantity: 0 });
    expect(isProductAvailable(product)).toBe(false);
    expect(isVariantAvailable(product, makeVariant({ quantity: 2 }))).toBe(true);
    expect(isVariantAvailable(product, makeVariant({ quantity: 0 }))).toBe(false);
  });

  it('findVariant returns matching variant or null', () => {
    const product = makeProduct();
    expect(findVariant(product, { color: 'brown' })).toBeNull();
    expect(findVariant(product, { color: 'brown', size: '40' })?.id).toBe(
      'var-brown-40'
    );
    expect(findVariant(product, { color: 'red', size: '40' })).toBeNull();
  });

  it('isOptionAvailable disables out-of-stock combinations', () => {
    const product = makeProduct();
    expect(isOptionAvailable(product, { color: 'brown' }, 'size', '40')).toBe(
      true
    );
    expect(isOptionAvailable(product, { color: 'brown' }, 'size', '42')).toBe(
      false
    );
  });
});
