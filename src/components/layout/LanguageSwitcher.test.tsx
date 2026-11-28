import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LanguageSwitcher } from 'components/layout/LanguageSwitcher';
import { useLocaleStore } from 'features/i18n/store/localeStore';

describe('LanguageSwitcher', () => {
  beforeEach(() => {
    localStorage.clear();
    useLocaleStore.setState({ locale: 'en', dir: 'ltr' });
  });

  it('opens list and changes locale', async () => {
     render(<LanguageSwitcher />);

    await userEvent.click(screen.getByLabelText(/language|اللغة/i));
    await userEvent.click(screen.getByRole('option', { name: /arabic|العربية/i }));
    expect(useLocaleStore.getState().locale).toBe('ar');
  });

  it('closes on outside click', async () => {
     render(
      <div>
        <LanguageSwitcher />
        <button type="button">outside</button>
      </div>
    );

    await userEvent.click(screen.getByLabelText(/language|اللغة/i));
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'outside' }));
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });
});
