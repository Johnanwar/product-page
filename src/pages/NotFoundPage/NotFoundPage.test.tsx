import { screen } from '@testing-library/react';
import { NotFoundPage } from 'pages/NotFoundPage/NotFoundPage';
import { renderWithProviders } from 'test-utils/renderWithProviders';

describe('NotFoundPage', () => {
  it('renders 404 messaging and home actions', () => {
    renderWithProviders(<NotFoundPage />);

    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to homepage/i })).toHaveAttribute(
      'href',
      '/'
    );
    expect(
      screen.getByRole('link', { name: /continue shopping/i })
    ).toHaveAttribute('href', '/');
  });
});
