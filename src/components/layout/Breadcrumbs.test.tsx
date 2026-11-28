import { screen } from '@testing-library/react';
import { renderWithProviders } from 'test-utils/renderWithProviders';
import { Breadcrumbs } from './Breadcrumbs';

describe('Breadcrumbs', () => {
  it('renders links and current page', () => {
    renderWithProviders(
      <Breadcrumbs
        items={[
          { label: 'Homepage', to: '/' },
          { label: 'Women', to: '/collections/women' },
          { label: 'Overshirt' },
        ]}
      />
    );

    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Homepage' })).toHaveAttribute(
      'href',
      '/'
    );
    expect(screen.getByText('Overshirt')).toHaveAttribute('aria-current', 'page');
  });

  it('returns null for empty items', () => {
    const { container } = renderWithProviders(<Breadcrumbs items={[]} />);
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    expect(container.querySelector('nav')).toBeNull();
  });
});
