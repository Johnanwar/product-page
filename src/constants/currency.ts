import { CurrencyOption } from 'types/currency';

export const CURRENCIES: CurrencyOption[] = [
  { code: 'GBP', symbol: '£', labelKey: 'currency.GBP' },
  { code: 'USD', symbol: '$', labelKey: 'currency.USD' },
  { code: 'EGP', symbol: 'E£', labelKey: 'currency.EGP' },
  { code: 'EUR', symbol: '€', labelKey: 'currency.EUR' },
];

export const DEFAULT_CURRENCY = CURRENCIES[0];

/** Static display rates vs GBP base. */
export const CURRENCY_RATES: Record<string, number> = {
  GBP: 1,
  USD: 1.27,
  EGP: 40,
  EUR: 1.17,
};
