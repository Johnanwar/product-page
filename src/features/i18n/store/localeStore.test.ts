import { useLocaleStore } from 'features/i18n/store/localeStore';

describe('localeStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useLocaleStore.setState({ locale: 'en', dir: 'ltr' });
  });

  it('sets locale and direction', () => {
    useLocaleStore.getState().setLocale('ar');
    expect(useLocaleStore.getState().locale).toBe('ar');
    expect(useLocaleStore.getState().dir).toBe('rtl');

    useLocaleStore.getState().setLocale('en');
    expect(useLocaleStore.getState().dir).toBe('ltr');

    useLocaleStore.getState().setLocale('xx' as never);
    expect(useLocaleStore.getState().dir).toBe('ltr');
  });
});
