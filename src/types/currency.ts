export type CurrencyCode = 'USD' | 'GBP' | 'EGP' | 'EUR';

export interface CurrencyOption {
  code: CurrencyCode;
  symbol: string;
  labelKey: string;
}

/** Design product prices are authored in GBP. */
export const BASE_CURRENCY: CurrencyCode = 'GBP';
