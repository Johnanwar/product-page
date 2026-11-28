export type CurrencyCode = 'USD' | 'GBP' | 'EGP' | 'EUR';

export interface CurrencyOption {
  code: CurrencyCode;
  symbol: string;
  labelKey: string;
}

/** API prices are treated as this base currency before conversion. */
export const BASE_CURRENCY: CurrencyCode = 'EGP';
