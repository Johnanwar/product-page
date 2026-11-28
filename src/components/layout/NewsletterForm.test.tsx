import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from 'test-utils/renderWithProviders';
import { NewsletterForm } from './NewsletterForm';

describe('NewsletterForm', () => {
  it('accepts email and clears on submit', async () => {
    renderWithProviders(<NewsletterForm />);

    const input = screen.getByLabelText(/get latest offers/i);
    await userEvent.type(input, 'hello@example.com');
    expect(input).toHaveValue('hello@example.com');

    await userEvent.click(
      screen.getByRole('button', { name: /subscribe/i })
    );
    expect(input).toHaveValue('');
  });
});
