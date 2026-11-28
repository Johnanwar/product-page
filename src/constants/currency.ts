import { CurrencyOption } from 'types/currency';

export const CURRENCIES: CurrencyOption[] = [
  { code: 'EGP', symbol: 'E£', labelKey: 'currency.EGP' },
  { code: 'GBP', symbol: '£', labelKey: 'currency.GBP' },
  { code: 'USD', symbol: '$', labelKey: 'currency.USD' },
  { code: 'EUR', symbol: '€', labelKey: 'currency.EUR' },
];

export const DEFAULT_CURRENCY = CURRENCIES[0];

/** Static display rates vs EGP base (API product prices). */
export const CURRENCY_RATES: Record<string, number> = {
  EGP: 1,
  USD: 0.032,
  GBP: 0.025,
  EUR: 0.029,
};
