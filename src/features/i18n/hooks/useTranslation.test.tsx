import { renderHook } from '@testing-library/react';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { useLocaleStore } from 'features/i18n/store/localeStore';

describe('useTranslation', () => {
  beforeEach(() => {
    localStorage.clear();
    useLocaleStore.setState({ locale: 'en', dir: 'ltr' });
  });

  it('interpolates params and returns missing keys', () => {
    const { result } = renderHook(() => useTranslation());
    expect(result.current.t('product.sold', { count: 12 })).toContain('12');
    expect(result.current.t('missing.path')).toBe('missing.path');
  });
});
