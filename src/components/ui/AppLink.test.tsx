import { screen } from '@testing-library/react';
import { AppLink } from 'components/ui/AppLink';
import { renderWithProviders } from 'test-utils/renderWithProviders';

describe('AppLink', () => {
  it('uses router link for internal paths', () => {
    renderWithProviders(<AppLink to="/products/a">Internal</AppLink>);
    expect(screen.getByRole('link', { name: 'Internal' })).toHaveAttribute(
      'href',
      '/products/a'
    );
  });

  it('uses anchor for external urls', () => {
    renderWithProviders(
      <AppLink to="https://example.com">External</AppLink>
    );
    expect(screen.getByRole('link', { name: 'External' })).toHaveAttribute(
      'href',
      'https://example.com'
    );
  });
});
