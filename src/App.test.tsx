import { render, screen } from '@testing-library/react';
import App from './App';
import { mockProductFetch } from 'test-utils/renderWithProviders';
import { useCartStore } from 'features/cart/store/cartStore';

beforeEach(() => {
  localStorage.clear();
  useCartStore.setState({ items: [], isOpen: false });
  mockProductFetch();
});

test('renders promo header and footer chrome', async () => {
  render(<App />);
  expect(
    screen.getByText(/new season coming|موسم جديد/i)
  ).toBeInTheDocument();
  expect(
    screen.getAllByLabelText('John Lewis & Partners').length
  ).toBeGreaterThan(0);
  expect(screen.getByLabelText(/language|اللغة/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/currency|العملة/i)).toBeInTheDocument();
});
