import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { DEFAULT_LOCALE, LOCALES } from 'constants/locale';
import { LocaleCode, LocaleDirection } from 'types/i18n';

interface LocaleState {
  locale: LocaleCode;
  dir: LocaleDirection;
  setLocale: (locale: LocaleCode) => void;
}

const resolveDir = (locale: LocaleCode): LocaleDirection =>
  LOCALES.find((item) => item.code === locale)?.dir ?? DEFAULT_LOCALE.dir;

export const useLocaleStore = create<LocaleState>()(
  persist(
    immer((set) => ({
      locale: DEFAULT_LOCALE.code,
      dir: DEFAULT_LOCALE.dir,
      setLocale: (locale) =>
        set((state) => {
          state.locale = locale;
          state.dir = resolveDir(locale);
        }),
    })),
    {
      name: 'pdp-locale-v1',
      partialize: (state) => ({ locale: state.locale, dir: state.dir }),
    }
  )
);
