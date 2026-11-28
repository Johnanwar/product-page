import { screen } from '@testing-library/react';
import { renderWithProviders } from 'test-utils/renderWithProviders';
import { PromoBanner } from './PromoBanner';

describe('PromoBanner', () => {
  it('renders promo message and countdown', () => {
    renderWithProviders(<PromoBanner />);
    expect(
      screen.getByText(/new season coming/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/\d{2}:\d{2}/)).toBeInTheDocument();
  });
});
