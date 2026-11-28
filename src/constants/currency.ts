import { CurrencyOption } from 'types/currency';

export const CURRENCIES: CurrencyOption[] = [
  { code: 'USD', symbol: '$', labelKey: 'currency.USD' },
  { code: 'GBP', symbol: '£', labelKey: 'currency.GBP' },
  { code: 'EGP', symbol: 'E£', labelKey: 'currency.EGP' },
  { code: 'EUR', symbol: '€', labelKey: 'currency.EUR' },
];

export const DEFAULT_CURRENCY = CURRENCIES[0];

/**
 * Static display rates vs API base (EGP).
 * Update when live FX is required.
 */
export const CURRENCY_RATES: Record<string, number> = {
  EGP: 1,
  USD: 0.032,
  GBP: 0.025,
  EUR: 0.029,
};
