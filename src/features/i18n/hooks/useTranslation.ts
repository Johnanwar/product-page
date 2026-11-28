import { useCallback } from 'react';
import { dictionaries } from 'features/i18n/dictionaries';
import { useLocaleStore } from 'features/i18n/store/localeStore';
import { getByPath } from 'lib/getByPath';

type Params = Record<string, string | number>;

const interpolate = (value: string, params?: Params): string => {
  if (!params) return value;
  return Object.entries(params).reduce(
    (text, [key, param]) => text.replace(new RegExp(`{{${key}}}`, 'g'), String(param)),
    value
  );
};

export function useTranslation() {
  const locale = useLocaleStore((state) => state.locale);
  const dir = useLocaleStore((state) => state.dir);
  const setLocale = useLocaleStore((state) => state.setLocale);

  const t = useCallback(
    (key: string, params?: Params): string => {
      const dict = dictionaries[locale] ?? dictionaries.en;
      const value = getByPath(dict, key);
      if (typeof value !== 'string') return key;
      return interpolate(value, params);
    },
    [locale]
  );

  return { t, locale, dir, setLocale };
}
