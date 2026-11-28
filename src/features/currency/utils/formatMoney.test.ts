import {
  convertFromBase,
  formatMoney,
  getBaseCurrency,
} from 'features/currency/utils/formatMoney';

describe('formatMoney', () => {
  it('converts from base currency', () => {
    expect(convertFromBase(100, 'EGP')).toBe(100);
    expect(convertFromBase(100, 'USD')).toBeCloseTo(3.2);
  });

  it('formats with project symbols', () => {
    expect(formatMoney(100, 'USD')).toMatch(/^\$/);
    expect(formatMoney(100, 'USD')).not.toMatch(/US\$/);
    expect(formatMoney(100, 'EGP')).toMatch(/^E£/);
  });

  it('supports arabic locale formatting', () => {
    const value = formatMoney(10, 'EGP', 'ar');
    expect(value.startsWith('E£')).toBe(true);
  });

  it('returns base currency', () => {
    expect(getBaseCurrency()).toBe('EGP');
  });

  it('falls back when Intl throws', () => {
    const spy = jest.spyOn(Intl, 'NumberFormat').mockImplementation(() => {
      throw new Error('intl failed');
    });
    expect(formatMoney(12.5, 'USD')).toBe('$0.40');
    spy.mockRestore();
  });

  it('falls back for unknown currency codes', () => {
    expect(convertFromBase(10, 'XYZ' as never)).toBe(10);
    expect(formatMoney(10, 'XYZ' as never)).toContain('XYZ');
  });
});
