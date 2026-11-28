import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ReviewsFilter } from 'components/reviews/ReviewsFilter';

describe('ReviewsFilter', () => {
  it('toggles accordion, ratings and topics', async () => {
     const onToggleRating = jest.fn();
    const onToggleTopic = jest.fn();

    render(
      <ReviewsFilter
        selectedRatings={[5]}
        selectedTopics={['quality']}
        onToggleRating={onToggleRating}
        onToggleTopic={onToggleTopic}
      />
    );

    await userEvent.click(screen.getByLabelText(/4/));
    expect(onToggleRating).toHaveBeenCalledWith(4);

    await userEvent.click(screen.getByLabelText(/seller services/i));
    expect(onToggleTopic).toHaveBeenCalledWith('seller');

    await userEvent.click(screen.getByRole('button', { name: /^rating$/i }));
    expect(screen.queryByLabelText(/5/)).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: /^rating$/i }));
    expect(screen.getByLabelText(/5/)).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: /review topics/i }));
    expect(screen.queryByLabelText(/product quality/i)).not.toBeInTheDocument();
  });
});
