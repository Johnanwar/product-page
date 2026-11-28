import { act, renderHook } from '@testing-library/react';
import { getDefaultSelection } from 'features/product/api/product.mapper';
import { mainProduct } from 'features/product/data/mainProduct';
import { useVariantSelection } from 'features/product/hooks/useVariantSelection';

describe('useVariantSelection', () => {
  it('starts with the default selection', () => {
    const initial = getDefaultSelection(mainProduct);
    const { result } = renderHook(() =>
      useVariantSelection(mainProduct, initial)
    );

    expect(result.current.selected).toEqual(initial);
    expect(result.current.isComplete).toBe(true);
    expect(result.current.selectedVariant).not.toBeNull();
    expect(result.current.canAddToCart).toBe(true);
  });

  it('updates selection via setOption', () => {
    const initial = getDefaultSelection(mainProduct);
    const { result } = renderHook(() =>
      useVariantSelection(mainProduct, initial)
    );

    act(() => {
      result.current.setOption('size', '10');
    });

    expect(result.current.selected.size).toBe('10');
    expect(result.current.selectedVariant?.variation_props).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          variation: 'size',
          variation_prop: '10',
        }),
      ])
    );
  });

  it('reports canAddToCart false when selection is incomplete', () => {
    const { result } = renderHook(() =>
      useVariantSelection(mainProduct, { color: 'Royal Brown' })
    );

    expect(result.current.isComplete).toBe(false);
    expect(result.current.canAddToCart).toBe(false);
  });

  it('checks option availability with checkOption', () => {
    const initial = getDefaultSelection(mainProduct);
    const { result } = renderHook(() =>
      useVariantSelection(mainProduct, initial)
    );

    expect(result.current.checkOption('size', '6')).toBe(true);
    expect(result.current.checkOption('size', '999')).toBe(false);
  });
});
