import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { CURRENCIES, DEFAULT_CURRENCY } from 'constants/currency';
import { CurrencyCode } from 'types/currency';

interface CurrencyState {
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
}

const isValidCurrency = (code: string): code is CurrencyCode =>
  CURRENCIES.some((item) => item.code === code);

export const useCurrencyStore = create<CurrencyState>()(
  persist(
    immer((set) => ({
      currency: DEFAULT_CURRENCY.code,
      setCurrency: (currency) =>
        set((state) => {
          if (isValidCurrency(currency)) {
            state.currency = currency;
          }
        }),
    })),
    {
      name: 'pdp-currency-v1',
      partialize: (state) => ({ currency: state.currency }),
    }
  )
);
