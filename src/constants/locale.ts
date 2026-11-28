import { LocaleOption } from 'types/i18n';

export const LOCALES: LocaleOption[] = [
  { code: 'en', labelKey: 'locale.en', dir: 'ltr', flag: '🇺🇸' },
  { code: 'ar', labelKey: 'locale.ar', dir: 'rtl', flag: '🇪🇬' },
];

export const DEFAULT_LOCALE = LOCALES[0];
