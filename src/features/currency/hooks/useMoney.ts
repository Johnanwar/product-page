import { useCallback } from 'react';
import { useCurrencyStore } from 'features/currency/store/currencyStore';
import { formatMoney } from 'features/currency/utils/formatMoney';
import { useLocaleStore } from 'features/i18n/store/localeStore';
import { CURRENCIES } from 'constants/currency';
import { CurrencyCode } from 'types/currency';

export function useMoney() {
  const currency = useCurrencyStore((state) => state.currency);
  const setCurrency = useCurrencyStore((state) => state.setCurrency);
  const locale = useLocaleStore((state) => state.locale);

  const format = useCallback(
    (amountInBase: number, override?: CurrencyCode) =>
      formatMoney(amountInBase, override ?? currency, locale),
    [currency, locale]
  );

  const current = CURRENCIES.find((item) => item.code === currency) ?? CURRENCIES[0];

  return {
    currency,
    setCurrency,
    format,
    symbol: current.symbol,
    options: CURRENCIES,
  };
}
