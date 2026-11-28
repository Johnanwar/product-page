import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ReviewsSection } from 'components/reviews/ReviewsSection';
import { renderWithProviders } from 'test-utils/renderWithProviders';

describe('ReviewsSection', () => {
  it('filters by tab, rating and topic', async () => {
    renderWithProviders(<ReviewsSection />);

    expect(
      screen.getByRole('heading', { name: /product reviews/i })
    ).toBeInTheDocument();

    await userEvent.click(screen.getByRole('tab', { name: /with photo/i }));
    expect(screen.getAllByRole('article').length).toBeGreaterThan(0);

    await userEvent.click(screen.getByRole('checkbox', { name: /5/ }));
    await userEvent.click(
      screen.getByRole('checkbox', { name: /product quality/i })
    );
    await userEvent.click(
      screen.getByRole('tab', { name: /with description/i })
    );
  });

  it('can show empty filtered state', async () => {
    renderWithProviders(<ReviewsSection />);

    await userEvent.click(screen.getByRole('checkbox', { name: /^1$/ }));
    expect(await screen.findByText(/no reviews yet/i)).toBeInTheDocument();
  });
});
