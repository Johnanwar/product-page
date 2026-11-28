import { useCurrencyStore } from 'features/currency/store/currencyStore';

describe('currencyStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useCurrencyStore.setState({ currency: 'EGP' });
  });

  it('sets a valid currency', () => {
    useCurrencyStore.getState().setCurrency('USD');
    expect(useCurrencyStore.getState().currency).toBe('USD');
  });

  it('ignores invalid currency codes', () => {
    useCurrencyStore.getState().setCurrency('USD');
    useCurrencyStore.getState().setCurrency('XXX' as never);
    expect(useCurrencyStore.getState().currency).toBe('USD');
  });
});
