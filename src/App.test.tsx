import { render, screen } from '@testing-library/react';
import App from './App';

test('renders promo header and footer chrome', async () => {
  render(<App />);
  expect(
    screen.getByText(/new season coming|موسم جديد/i)
  ).toBeInTheDocument();
  expect(screen.getAllByLabelText('John Lewis & Partners').length).toBeGreaterThan(0);
  expect(screen.getByLabelText(/language|اللغة/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/currency|العملة/i)).toBeInTheDocument();
});
