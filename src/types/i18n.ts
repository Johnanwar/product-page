export type LocaleCode = 'en' | 'ar';

export type LocaleDirection = 'ltr' | 'rtl';

export interface LocaleOption {
  code: LocaleCode;
  labelKey: string;
  dir: LocaleDirection;
  flag: string;
}
