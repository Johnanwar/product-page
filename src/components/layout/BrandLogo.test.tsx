import { screen } from '@testing-library/react';
import { renderWithProviders } from 'test-utils/renderWithProviders';
import { BrandLogo } from './BrandLogo';

describe('BrandLogo', () => {
  it('links home with brand label', () => {
    renderWithProviders(<BrandLogo />);
    const link = screen.getByRole('link', { name: 'John Lewis & Partners' });
    expect(link).toHaveAttribute('href', '/');
    expect(screen.getByAltText('John Lewis & Partners')).toBeInTheDocument();
  });
});
