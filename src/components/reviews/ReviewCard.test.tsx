import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ReviewCard } from 'components/reviews/ReviewCard';
import { PRODUCT_REVIEWS } from 'features/product/data/reviewsData';

describe('ReviewCard', () => {
  it('toggles helpful votes', async () => {
    const review = PRODUCT_REVIEWS[0];
    render(<ReviewCard review={review} />);

    const helpful = screen.getByRole('button', { name: 'Helpful' });
    const notHelpful = screen.getByRole('button', { name: 'Not helpful' });

    await userEvent.click(helpful);
    expect(helpful).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByText(String(review.helpfulCount + 1))
    ).toBeInTheDocument();

    await userEvent.click(helpful);
    expect(helpful).toHaveAttribute('aria-pressed', 'false');

    await userEvent.click(helpful);
    await userEvent.click(notHelpful);
    expect(notHelpful).toHaveAttribute('aria-pressed', 'true');

    await userEvent.click(notHelpful);
    expect(notHelpful).toHaveAttribute('aria-pressed', 'false');
  });
});
