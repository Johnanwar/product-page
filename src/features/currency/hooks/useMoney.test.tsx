import { renderHook, act } from '@testing-library/react';
import { useMoney } from 'features/currency/hooks/useMoney';
import { useCurrencyStore } from 'features/currency/store/currencyStore';

describe('useMoney', () => {
  beforeEach(() => {
    localStorage.clear();
    useCurrencyStore.setState({ currency: 'EGP' });
  });

  it('formats and switches currency', () => {
    const { result } = renderHook(() => useMoney());
    expect(result.current.format(100)).toMatch(/^E£/);
    expect(result.current.format(100, 'USD')).toMatch(/^\$/);

    act(() => {
      result.current.setCurrency('USD');
    });
    expect(result.current.currency).toBe('USD');
    expect(result.current.format(100)).toMatch(/^\$/);

    act(() => {
      useCurrencyStore.setState({ currency: 'NOPE' as never });
    });
    expect(result.current.symbol).toBeTruthy();
  });
});
