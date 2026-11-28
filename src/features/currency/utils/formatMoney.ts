import { CURRENCIES, CURRENCY_RATES } from 'constants/currency';
import { BASE_CURRENCY, CurrencyCode } from 'types/currency';

export function convertFromBase(amount: number, to: CurrencyCode): number {
  const rate = CURRENCY_RATES[to] ?? 1;
  return amount * rate;
}

export function formatMoney(
  amountInBase: number,
  currency: CurrencyCode,
  locale = 'en'
): string {
  const converted = convertFromBase(amountInBase, currency);
  const meta = CURRENCIES.find((item) => item.code === currency);
  const symbol = meta?.symbol ?? currency;

  try {
    return new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-GB', {
      style: 'currency',
      currency,
      currencyDisplay: 'symbol',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(converted);
  } catch {
    return `${symbol}${converted.toFixed(2)}`;
  }
}

export function getBaseCurrency(): CurrencyCode {
  return BASE_CURRENCY;
}
