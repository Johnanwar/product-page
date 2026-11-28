import ar from 'locales/ar.json';
import en from 'locales/en.json';
import { LocaleCode } from 'types/i18n';

export const dictionaries: Record<LocaleCode, Record<string, unknown>> = {
  en: en as Record<string, unknown>,
  ar: ar as Record<string, unknown>,
};
