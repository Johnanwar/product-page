export type CurrencyCode = 'USD' | 'GBP' | 'EGP' | 'EUR';

export interface CurrencyOption {
  code: CurrencyCode;
  symbol: string;
  labelKey: string;
}

/** EasyOrders product prices are treated as EGP by default. */
export const BASE_CURRENCY: CurrencyCode = 'EGP';
