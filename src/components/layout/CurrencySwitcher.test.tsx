import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CurrencySwitcher } from 'components/layout/CurrencySwitcher';
import { useCurrencyStore } from 'features/currency/store/currencyStore';

describe('CurrencySwitcher', () => {
  beforeEach(() => {
    localStorage.clear();
    useCurrencyStore.setState({ currency: 'EGP' });
  });

  it('opens list and changes currency', async () => {
     render(<CurrencySwitcher />);

    await userEvent.click(screen.getByLabelText(/currency|العملة/i));
    expect(screen.getByRole('listbox')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('option', { name: /usd/i }));
    expect(useCurrencyStore.getState().currency).toBe('USD');
  });

  it('closes on outside click', async () => {
     render(
      <div>
        <CurrencySwitcher />
        <button type="button">outside</button>
      </div>
    );

    await userEvent.click(screen.getByLabelText(/currency|العملة/i));
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'outside' }));
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });
});
